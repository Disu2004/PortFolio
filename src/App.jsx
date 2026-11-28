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
  isp: data.isp,
  org: data.org,
  asn: data.as,
  timezone: data.timezone,
});

const fetchIpApi = async () => {
  // Try server-side proxy first (works on both HTTP and HTTPS)
  try {
    const proxyRes = await fetchWithTimeout('/api/ip-location', 5000);
    const ct = proxyRes.headers.get('content-type') || '';
    if (proxyRes.ok && ct.includes('application/json')) {
      const data = await proxyRes.json();
      if (data && data.status === 'success') return normalizeIpApiPayload(data);
    }
  } catch { /* ignore */ }

  // Direct call only works on HTTP (no mixed-content)
  if (window.location.protocol === 'http:') {
    try {
      const res = await fetchWithTimeout(
        'http://ip-api.com/json/?fields=status,continent,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query',
        5000
      );
      if (res.ok) {
        const data = await res.json();
        if (data && data.status === 'success') return normalizeIpApiPayload(data);
      }
    } catch { /* ignore */ }
  }
  return null;
};

const fetchIpWho = async () => {
  try {
    const res = await fetchWithTimeout('https://ipwho.is/?output=json', 6000);
    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false) {
        return {
          ip: data.ip,
          continent: data.continent,
          country: data.country,
          country_code: data.country_code,
          region: data.region,
          city: data.city,
          postal: data.postal,
          latitude: data.latitude,
          longitude: data.longitude,
          isp: data.connection?.isp,
          org: data.connection?.org,
          asn: data.connection?.asn,
          timezone: data.timezone?.id,
        };
      }
    }
  } catch { /* ignore */ }
  return null;
};

const fetchIpApiCo = async () => {
  try {
    const res = await fetchWithTimeout('https://ipapi.co/json/', 6000);
    if (res.ok) {
      const data = await res.json();
      if (data && !data.error) {
        return {
          ip: data.ip,
          continent: data.continent_code,
          country: data.country_name,
          country_code: data.country_code,
          region: data.region,
          city: data.city,
          postal: data.postal,
          latitude: data.latitude,
          longitude: data.longitude,
          isp: data.org,
          org: data.org,
          asn: data.asn,
          timezone: data.timezone,
          calling_code: data.country_calling_code,
          capital: data.country_capital,
          is_eu: data.in_eu,
        };
      }
    }
  } catch { /* ignore */ }
  return null;
};

const fetchAllLocationData = async () => {
  const [ipApi, ipWho, ipApiCo] = await Promise.allSettled([
    fetchIpApi(),
    fetchIpWho(),
    fetchIpApiCo(),
  ]);
  return {
    ipApi: ipApi.status === 'fulfilled' ? ipApi.value : null,
    ipWho: ipWho.status === 'fulfilled' ? ipWho.value : null,
    ipApiCo: ipApiCo.status === 'fulfilled' ? ipApiCo.value : null,
  };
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

    fetchAllLocationData().then(({ ipApi, ipWho, ipApiCo }) => {
      // Pick best available source for primary fields (ip-api > ipwho > ipapi.co)
      const best = ipApi || ipWho || ipApiCo || {};

      const locationLabel = [best.city, best.region, best.country]
        .filter(Boolean)
        .join(', ');

      const mapsUrl = buildMapsUrl(best.latitude, best.longitude, locationLabel);

      // Format each API's city/region for comparison
      const loc = (d) => d ? `${d.city || '?'}, ${d.region || '?'}, ${d.country || '?'}` : 'Failed';
      const coords = (d) => d ? `${d.latitude ?? '?'}, ${d.longitude ?? '?'}` : '—';

      const templateParams = {
        time: new Date().toLocaleString(),
        maps_url: mapsUrl,
        ...deviceInfo,
        page: window.location.href,
        referrer: document.referrer || 'Direct',

        // Primary fields (from best source)
        ip: pick(best.ip),
        location: pick(locationLabel, 'Unknown Location'),
        latitude: pick(best.latitude),
        longitude: pick(best.longitude),
        city: pick(best.city),
        region: pick(best.region),
        country: pick(best.country),
        country_code: pick(best.country_code),
        continent: pick(best.continent),
        postal: pick(best.postal),
        isp: pick(best.isp),
        org: pick(best.org),
        asn: pick(best.asn),
        timezone_id: pick(best.timezone),
        calling_code: pick(best.calling_code),
        capital: pick(best.capital),
        is_eu: best.is_eu === true ? 'Yes' : best.is_eu === false ? 'No' : 'Unknown',
        location_source: ipApi ? 'ip-api.com' : ipWho ? 'ipwho.is' : ipApiCo ? 'ipapi.co' : 'None',

        // All 3 API results for comparison
        ipapi_location: loc(ipApi),
        ipapi_coords: coords(ipApi),
        ipwho_location: loc(ipWho),
        ipwho_coords: coords(ipWho),
        ipapico_location: loc(ipApiCo),
        ipapico_coords: coords(ipApiCo),
      };

      emailjs
        .send('service_nicinac', 'template_332md0n', templateParams, 'xxa5TfoomBMBFVawf')
        .then(() => console.log('Visit notification sent.'))
        .catch((err) => console.error('Failed to send visit notification', err));
    }).catch((err) => {
      console.error('Location fetch failed entirely:', err);
    });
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
