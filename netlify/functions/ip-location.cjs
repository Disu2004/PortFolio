exports.handler = async (event) => {
  try {
    const rawIp =
      event.headers['x-nf-client-connection-ip'] ||
      event.headers['client-ip'] ||
      (event.headers['x-forwarded-for'] || '').split(',')[0].trim();

    const target = rawIp
      ? `http://ip-api.com/json/${encodeURIComponent(rawIp)}?fields=status,message,continent,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query`
      : 'http://ip-api.com/json/?fields=status,message,continent,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query';

    const response = await fetch(target);
    const data = await response.json();

    return {
      statusCode: response.ok ? 200 : 502,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'fail', message: error.message }),
    };
  }
};
