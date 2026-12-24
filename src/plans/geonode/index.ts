import { ProxyConfig, ProxyGenerationTypesConstant } from '../../@types';
import { formatProxyString, randomString } from '../../utils';
import { formatHost, formatPort } from './utils';

export const generateGeonodeStickyProxies = (input: ProxyConfig) => {
  const {
    host,
    euHost,
    asiaHost,
    password,
    country,
    domain,
    username,
    city,
    state,
    sessionDuration,
    proxyFormat,
    stickyPort,
    rotatingPort,
    socksStickyPort,
    socksRotatingPort,
    authType,
    isUDP,
    poolMode,
    asn,
    deviceType,
  } = input;

  const proxyPort = formatPort({
    authType,
    stickyPort,
    rotatingPort,
    socksStickyPort,
    socksRotatingPort,
    type: ProxyGenerationTypesConstant.STICKY,
  });

  const formattedHost = formatHost({
    country: country.toLowerCase(),
    host,
    euHost,
    asiaHost,
  });

  let proxyString = `country-${country.toLowerCase()}`;

  if (city) {
    proxyString = `country-${country.toLowerCase()}-city-${city}`;
  }

  if (state) {
    proxyString = `country-${country.toLowerCase()}-state-${state}`;
  }

  proxyString = `${proxyString}-session-${randomString(8)}`;

  if (isUDP) {
    proxyString += `-requireUdp-true`;
  }

  if (poolMode) {
    proxyString += `-poolmode-fast`;
  }

  if (asn) {
    proxyString += `-asn-${asn}`;
  }

  if (deviceType) {
    proxyString += `-os-${deviceType}`;
  }

  if (sessionDuration) {
    proxyString += `-lifetime-${sessionDuration}`;
  } else {
    proxyString += `-lifetime-60`;
  }

  const part1 = `${formattedHost}.${domain}`;
  const part2 = `${proxyPort}`;
  const part3 = `${username}-${proxyString}`;
  const part4 = `${password}`;

  return formatProxyString({ part1, part2, part3, part4, proxyFormat });
};

export const generateGeonodeRotatingProxies = (input: ProxyConfig) => {
  const {
    host,
    euHost,
    asiaHost,
    password,
    country,
    domain,
    username,
    city,
    state,
    proxyFormat,
    authType,
    stickyPort,
    rotatingPort,
    socksStickyPort,
    socksRotatingPort,
    isUDP,
    poolMode,
    asn,
    deviceType,
  } = input;

  const proxyPort = formatPort({
    authType,
    stickyPort,
    rotatingPort,
    socksStickyPort,
    socksRotatingPort,
    type: ProxyGenerationTypesConstant.ROTATING,
  });

  const formattedHost = formatHost({
    country: country.toLowerCase(),
    host,
    euHost,
    asiaHost,
  });

  let proxyString = `country-${country.toLowerCase()}`;

  if (city) {
    proxyString = `country-${country.toLowerCase()}-city-${city}`;
  }

  if (state) {
    proxyString = `country-${country.toLowerCase()}-state-${state}`;
  }

  if (isUDP) {
    proxyString += `-requireUdp-true`;
  }

  if (poolMode) {
    proxyString += `-poolmode-fast`;
  }

  if (asn) {
    proxyString += `-asn-${asn}`;
  }

  if (deviceType) {
    proxyString += `-os-${deviceType}`;
  }

  const part1 = `${formattedHost}.${domain}`;
  const part2 = `${proxyPort}`;
  const part3 = `${username}-${proxyString}`;
  const part4 = `${password}`;

  return formatProxyString({ part1, part2, part3, part4, proxyFormat });
};
