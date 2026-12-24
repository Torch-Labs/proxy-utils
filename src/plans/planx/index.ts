import { ProxyConfig } from '../../@types';
import { formatProxyString, randomString } from '../../utils';
import { formatHostAndPort } from './utils';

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

export const generatePlanXStickyProxies = (input: ProxyConfig) => {
  const {
    country,
    poolConfig,
    username,
    password,
    sessionDuration,
    city,
    state,
    deviceType,
    streaming,
    staticIps,
    pawn,
    asn,
    region,
    proxyFormat,
  } = input;

  const { host, port, domain } = formatHostAndPort({ countryCode: country, poolConfig: poolConfig ?? [] });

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

  const part1 = `${host}.${domain}`;
  const part2 = `${port}`;
  const part3 = `${username}`;
  const part4 = `${password}-${proxyString}`;

  return formatProxyString({ part1, part2, part3, part4, proxyFormat });
};

export const generatePlanXRotatingProxies = (input: ProxyConfig) => {
  const {
    country,
    poolConfig,
    username,
    password,
    city,
    state,
    deviceType,
    streaming,
    staticIps,
    pawn,
    asn,
    region,
    proxyFormat,
  } = input;

  const { host, port, domain, isCustom } = formatHostAndPort({ countryCode: country, poolConfig: poolConfig ?? [] });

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

  const part1 = `${host}.${domain}`;
  const part2 = `${port}`;
  const part3 = `${username}`;
  const part4 = isCustom ? `${password}` : `${password}-${proxyString}`;

  return formatProxyString({ part1, part2, part3, part4, proxyFormat });
};
