import { ProxyConfig } from '../../@types';
import { formatProxyString, randomString } from '../../utils';
import { formatHostAndPort } from './utils';

const DEFAULT_IPROYAL_PORT = 12321;
const DEFAULT_IPROYAL_EU_PORT = 12323;
const DEFAULT_IPROYAL_ASIA_PORT = 12322;
const DEFAULT_IPROYAL_SOCKS_PORT = 12324;
const DEFAULT_IPROYAL_EU_SOCKS_PORT = 12326;
const DEFAULT_IPROYAL_ASIA_SOCKS_PORT = 12325;

// IPRoyal region targeting (e.g. region-europe) replaces country/city/state targeting entirely.
const buildLocationString = (input: { country: string; city?: string; state?: string; region?: string }) => {
  const { country, city, state, region } = input;

  if (region) {
    return `region-${region.toLowerCase()}`;
  }

  const countryString = `country-${country.toLowerCase()}`;

  if (state) {
    return `${countryString}_state-${state}`;
  }

  if (city) {
    return `${countryString}_city-${city}`;
  }

  return countryString;
};

export const generateIPRoyalStickyProxies = (input: ProxyConfig) => {
  const {
    host,
    euHost,
    asiaHost,
    socksHost,
    socksEuHost,
    socksAsiaHost,
    password,
    country,
    domain,
    username,
    state,
    city,
    deviceType,
    sessionDuration,
    proxyFormat,
    port,
    euPort,
    asiaPort,
    socksPort,
    socksEuPort,
    socksAsiaPort,
    authType,
    streaming,
    staticIps,
    pawn,
    asn,
    region,
  } = input;

  const proxyPort = port ?? DEFAULT_IPROYAL_PORT;
  const proxyEuPort = euPort ?? DEFAULT_IPROYAL_EU_PORT;
  const proxyAsiaPort = asiaPort ?? DEFAULT_IPROYAL_ASIA_PORT;
  const proxySocksPort = socksPort ?? DEFAULT_IPROYAL_SOCKS_PORT;
  const proxyEuSocksPort = socksEuPort ?? DEFAULT_IPROYAL_EU_SOCKS_PORT;
  const proxyAsiaSocksPort = socksAsiaPort ?? DEFAULT_IPROYAL_ASIA_SOCKS_PORT;

  const proxyEuHost = euHost ? euHost : `${host}eu`;
  const proxyAsiaHost = asiaHost ? asiaHost : `${host}asia`;
  const proxySocksEuHost = socksEuHost ? socksEuHost : `${socksHost}eu`;
  const proxyAsiaSocksHost = socksAsiaHost ? socksAsiaHost : `${socksHost}asia`;

  const formattedHostAndConfig = formatHostAndPort({
    host: host,
    euHost: proxyEuHost,
    asiaHost: proxyAsiaHost,
    socksHost: socksHost,
    socksEuHost: proxySocksEuHost,
    socksAsiaHost: proxyAsiaSocksHost,
    port: proxyPort,
    euPort: proxyEuPort,
    asiaPort: proxyAsiaPort,
    socksPort: proxySocksPort,
    socksEuPort: proxyEuSocksPort,
    socksAsiaPort: proxyAsiaSocksPort,
    country: region ? '' : country.toLowerCase(),
    authType,
  });

  let proxyString = `${buildLocationString({ country, city, state, region })}_session-${randomString(8)}`;

  if (sessionDuration) {
    if (sessionDuration >= 60) {
      proxyString += `_lifetime-${Math.floor(sessionDuration / 60)}h`;
    } else {
      proxyString += `_lifetime-${sessionDuration}m`;
    }
  } else {
    proxyString += `_lifetime-1h`;
  }

  if (streaming) {
    proxyString += `_streaming-1`;
  }
  if (staticIps) {
    proxyString += `_skipispstatic-1`;
  }
  if (pawn) {
    proxyString += `_direct-1`;
  }

  if (deviceType) {
    proxyString += `_device-${deviceType}`;
  }

  if (asn) {
    proxyString += `_isp-${asn}`;
  }

  const part1 = `${formattedHostAndConfig.host}.${domain}`;
  const part2 = `${formattedHostAndConfig.port}`;
  const part3 = `${username}`;
  const part4 = `${password}-${proxyString}`;

  return formatProxyString({ part1, part2, part3, part4, proxyFormat });
};

export const generateIPRoyalRotatingProxies = (input: ProxyConfig) => {
  const {
    host,
    euHost,
    asiaHost,
    socksHost,
    socksEuHost,
    socksAsiaHost,
    password,
    country,
    domain,
    username,
    city,
    state,
    deviceType,
    proxyFormat,
    port,
    euPort,
    asiaPort,
    socksPort,
    socksEuPort,
    socksAsiaPort,
    streaming,
    authType,
    staticIps,
    pawn,
    asn,
    region,
  } = input;
  const proxyPort = port ?? DEFAULT_IPROYAL_PORT;
  const proxyEuPort = euPort ?? DEFAULT_IPROYAL_EU_PORT;
  const proxyAsiaPort = asiaPort ?? DEFAULT_IPROYAL_ASIA_PORT;
  const proxySocksPort = socksPort ?? DEFAULT_IPROYAL_SOCKS_PORT;
  const proxyEuSocksPort = socksEuPort ?? DEFAULT_IPROYAL_EU_SOCKS_PORT;
  const proxyAsiaSocksPort = socksAsiaPort ?? DEFAULT_IPROYAL_ASIA_SOCKS_PORT;

  const proxyEuHost = euHost ? euHost : `${host}eu`;
  const proxyAsiaHost = asiaHost ? asiaHost : `${host}asia`;
  const proxySocksEuHost = socksEuHost ? socksEuHost : `${socksHost}eu`;
  const proxyAsiaSocksHost = socksAsiaHost ? socksAsiaHost : `${socksHost}asia`;

  const formattedHostAndConfig = formatHostAndPort({
    host: host,
    euHost: proxyEuHost,
    asiaHost: proxyAsiaHost,
    socksHost: socksHost,
    socksEuHost: proxySocksEuHost,
    socksAsiaHost: proxyAsiaSocksHost,
    port: proxyPort,
    euPort: proxyEuPort,
    asiaPort: proxyAsiaPort,
    socksPort: proxySocksPort,
    socksEuPort: proxyEuSocksPort,
    socksAsiaPort: proxyAsiaSocksPort,
    country: region ? '' : country.toLowerCase(),
    authType,
  });

  let proxyString = buildLocationString({ country, city, state, region });

  if (streaming) {
    proxyString += `_streaming-1`;
  }

  if (staticIps) {
    proxyString += `_skipispstatic-1`;
  }

  if (pawn) {
    proxyString += `_direct-1`;
  }

  if (deviceType) {
    proxyString += `_device-${deviceType}`;
  }

  if (asn) {
    proxyString += `_isp-${asn}`;
  }

  const part1 = `${formattedHostAndConfig.host}.${domain}`;
  const part2 = `${formattedHostAndConfig.port}`;
  const part3 = `${username}`;
  const part4 = `${password}-${proxyString}`;

  return formatProxyString({ part1, part2, part3, part4, proxyFormat });
};
