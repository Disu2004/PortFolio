import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import About from './Components/About';
import NotFound from './Components/NotFound';
import emailjs from '@emailjs/browser';

const getBrowser = (ua) => {
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('SamsungBrowser')) return 'Samsung Browser';
  if (ua.includes('Opera') || ua.includes('OPR')) return 'Opera';
  if (ua.includes('Trident')) return 'Internet Explorer';
  if (ua.includes('Edge') || ua.includes('Edg')) return 'Edge';
  if (ua.includes('Chrome')) return 'Chrome';
  if (ua.includes('Safari')) return 'Safari';
  return 'Unknown';
};

const getOS = (ua) => {
  if (ua.includes('Win')) return 'Windows';
  if (ua.includes('Mac')) return 'MacOS';
  if (ua.includes('Linux')) return 'Linux';
  if (ua.includes('Android')) return 'Android';
  if (ua.includes('like Mac')) return 'iOS';
  return 'Unknown';
};

const getDevice = (ua) => {
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) return 'Tablet';
  if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) return 'Mobile';
  return 'Desktop';
};

const pick = (value, fallback = 'Unknown') =>
  value === undefined || value === null || value === '' ? fallback : value;

const toCoordinate = (value) => {
  if (value === undefined || value === null || value === '' || typeof value === 'boolean') {
    return null;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

const buildMapsUrl = (latitude, longitude, locationLabel) => {
  const lat = toCoordinate(latitude);
  const lng = toCoordinate(longitude);

  if (lat !== null && lng !== null && !(lat === 0 && lng === 0)) {
    // Single query param without '&' so EmailJS HTML escaping cannot break the link
    return `https://www.google.com/maps?q=${lat},${lng}`;
  }

  if (locationLabel && locationLabel !== 'Unknown Location') {
    return `https://www.google.com/maps?q=${encodeURIComponent(locationLabel)}`;
  }

  return 'https://www.google.com/maps';
};

const fetchWithTimeout = (url, ms = 5000) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
};

const normalizeIpApiPayload = (data) => ({
  ip: data.query,
  continent: data.continent,
  country: data.country,
  country_code: data.countryCode,
  region: data.regionName,
  city: data.city,
  postal: data.zip,
  latitude: data.lat,
  longitude: data.lon,
  connection: {
    isp: data.isp,
    org: data.org,
    asn: data.as,
  },
  timezone: {
    id: data.timezone,
  },
});

const fetchLocationData = async () => {
  // 1. Primary: server-side proxy (/api/ip-location via Vite proxy in dev, Netlify Function in prod)
  // calling ip-api.com accurately without HTTPS/Mixed-Content issues
  try {
    const proxyRes = await fetchWithTimeout('/api/ip-location', 5000);
    const contentType = proxyRes.headers.get('content-type') || '';
    if (proxyRes.ok && contentType.includes('application/json')) {
      const data = await proxyRes.json();
      if (data && data.status === 'success') {
        return normalizeIpApiPayload(data);
      }
    }
  } catch (error) {
    console.warn('/api/ip-location proxy failed, trying fallback APIs:', error);
  }

  // 2. Fallback on plain HTTP dev if proxy wasn't used
  if (window.location.protocol === 'http:') {
    try {
      const ipApiRes = await fetchWithTimeout(
        'http://ip-api.com/json/?fields=status,continent,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query',
        5000
      );
      if (ipApiRes.ok) {
        const data = await ipApiRes.json();
        if (data && data.status === 'success') {
          return normalizeIpApiPayload(data);
        }
      }
    } catch (error) {
      console.warn('Direct ip-api.com fetch failed:', error);
    }
  }

  // 3. HTTPS fallbacks
  try {
    const response = await fetchWithTimeout('https://ipwho.is/?output=json', 6000);
    if (response.ok) {
      const data = await response.json();
      if (data && data.success !== false) {
        return data;
      }
    }
  } catch (error) {
    console.warn('ipwho.is fetch failed:', error);
  }

  try {
    const freeIpRes = await fetchWithTimeout('https://freeipapi.com/api/json', 6000);
    if (freeIpRes.ok) {
      const data = await freeIpRes.json();
      if (data && data.ipAddress) {
        return {
          ip: data.ipAddress,
          continent: data.continent,
          country: data.countryName,
          country_code: data.countryCode,
          region: data.regionName,
          city: data.cityName,
          postal: data.zipCode,
          latitude: data.latitude,
          longitude: data.longitude,
          timezone: {
            id: Array.isArray(data.timeZones) ? data.timeZones[0] : undefined,
          },
        };
      }
    }
  } catch (error) {
    console.warn('freeipapi.com fetch failed:', error);
  }

  try {
    const ipapiRes = await fetchWithTimeout('https://ipapi.co/json/', 6000);
    if (ipapiRes.ok) {
      const data = await ipapiRes.json();
      if (data && !data.error) {
        return {
          ip: data.ip,
          continent: data.continent_code,
          country: data.country_name,
          country_code: data.country_code,
          region: data.region,
          city: data.city,
          postal: data.postal,
          calling_code: data.country_calling_code,
          capital: data.country_capital,
          is_eu: data.in_eu,
          latitude: data.latitude,
          longitude: data.longitude,
          connection: {
            isp: data.org,
            org: data.org,
            asn: data.asn,
          },
          timezone: {
            id: data.timezone,
            utc: data.utc_offset,
          },
        };
      }
    }
  } catch (error) {
    console.warn('ipapi.co fetch failed:', error);
  }

  return {};
};

function App() {
  useEffect(() => {
    if (sessionStorage.getItem('portfolio_visited')) return;
    sessionStorage.setItem('portfolio_visited', 'true');

    const ua = navigator.userAgent;
    const deviceInfo = {
      device: getDevice(ua),
      browser: getBrowser(ua),
      os: getOS(ua),
    };

    const sendEmail = (fields) => {
      const mapsUrl = buildMapsUrl(fields.latitude, fields.longitude, fields.location);

      const templateParams = {
        time: new Date().toLocaleString(),
        maps_url: mapsUrl,
        ...deviceInfo,
        page: window.location.href,
        referrer: document.referrer || 'Direct',
        ...fields,
      };

      emailjs
        .send('service_nicinac', 'template_332md0n', templateParams, 'xxa5TfoomBMBFVawf')
        .then(() => console.log('Visit notification sent.'))
        .catch((err) => console.error('Failed to send visit notification', err));
    };

    const sendLocationNotification = (ipData = {}) => {
      const fallbackLocation = [ipData.city, ipData.region, ipData.country]
        .filter(Boolean)
        .join(', ');

      const baseFields = {
        ip: pick(ipData.ip),
        continent: pick(ipData.continent),
        country: pick(ipData.country),
        country_code: pick(ipData.country_code),
        region: pick(ipData.region),
        city: pick(ipData.city),
        postal: pick(ipData.postal),
        calling_code: pick(ipData.calling_code),
        capital: pick(ipData.capital),
        is_eu: ipData.is_eu === true ? 'Yes' : ipData.is_eu === false ? 'No' : 'Unknown',
        flag_emoji: pick(ipData?.flag?.emoji, ''),
        isp: pick(ipData?.connection?.isp),
        org: pick(ipData?.connection?.org),
        asn: pick(ipData?.connection?.asn),
        timezone_id: pick(ipData?.timezone?.id),
        timezone_abbr: pick(ipData?.timezone?.abbr),
        utc_offset: pick(ipData?.timezone?.utc),
      };

      sendEmail({
        ...baseFields,
        location: pick(fallbackLocation, 'Unknown Location'),
        latitude: pick(ipData.latitude),
        longitude: pick(ipData.longitude),
        location_source: 'IP-based estimate',
      });
    };

    fetchLocationData().then(sendLocationNotification).catch(() => sendLocationNotification());
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/experience" element={<Navigate to="/#experience" replace />} />
        <Route path="/education" element={<Navigate to="/#education" replace />} />
        <Route path="/stack" element={<Navigate to="/#stack" replace />} />
        <Route path="/projects" element={<Navigate to="/#projects" replace />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
