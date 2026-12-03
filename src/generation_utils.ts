import { ProxyConfig, ProxyGenerationConfig, ProxyGenerationTypes, ProxyGenerationTypesConstant } from './@types';

type ProxyGenerationFunction = (input: ProxyConfig) => string;

type ProxyGenerationFunctions = {
  stickyGenerationFn: ProxyGenerationFunction;
  rotatingGenerationFn: ProxyGenerationFunction;
};

export const generateProxyForType = (
  config: ProxyConfig,
  type: ProxyGenerationTypes,
  generationFns: ProxyGenerationFunctions,
) => {
  if (type === ProxyGenerationTypesConstant.STICKY) {
    return generationFns.stickyGenerationFn(config);
  }
  return generationFns.rotatingGenerationFn(config);
};

export const generateProxies = (
  config: ProxyGenerationConfig,
  amount: number,
  type: ProxyGenerationTypes,
  generationFns: ProxyGenerationFunctions,
) => {
  if (!ProxyGenerationTypesConstant[type]) {
    throw new Error('Invalid proxy generation type');
  }

  // region targeting (e.g. iproyal region-europe) replaces country targeting, so a
  // region alone is enough: generate against one empty country slot, which the
  // plan generator ignores when a region is set
  const countryList = config.countryList?.length ? config.countryList : config.region ? [''] : [];

  if (countryList.length === 0) {
    return [];
  }

  const remainder = amount % countryList.length;
  const proxyAmount = Math.floor(amount / countryList.length);

  const generatedProxyList = [];
  const commonConfig = {
    domain: config.domain,
    host: config.host,
    euHost: config.euHost,
    asiaHost: config.asiaHost,
    socksHost: config.socksHost,
    socksEuHost: config.socksEuHost,
    socksAsiaHost: config.socksAsiaHost,
    password: config.password,
    port: config.port,
    euPort: config.euPort,
    asiaPort: config.asiaPort,
    socksPort: config.socksPort,
    socksEuPort: config.socksEuPort,
    socksAsiaPort: config.socksAsiaPort,
    username: config.username,
    sessionDuration: config.sessionDuration,
    ssl: config.ssl,
    streaming: config.streaming,
    staticIps: config.staticIps,
    pawn: config.pawn,
    proxyFormat: config.proxyFormat,
    authType: config.authType,
    httpsPort: config.httpsPort,
    stickyPort: config.stickyPort,
    rotatingPort: config.rotatingPort,
    socksStickyPort: config.socksStickyPort,
    socksRotatingPort: config.socksRotatingPort,
    poolConfig: config.poolConfig,
    providerConfig: config.providerConfig,
    deviceType: config.deviceType,
    isUDP: config.isUDP,
    asn: config.asn,
    region: config.region,
    filter: config.filter,
    poolMode: config.poolMode,
  };

  for (let i = 0; i < proxyAmount; i++) {
    countryList.forEach((country) => {
      const proxy = generateProxyForType(
        {
          country,
          city: config.city,
          state: config.state,
          ...commonConfig,
        },
        type,
        generationFns,
      );
      generatedProxyList.push(proxy);
    });
  }

  if (remainder > 0) {
    for (let i = 0; i < remainder; i++) {
      const proxy = generateProxyForType(
        {
          country: countryList[i],
          ...commonConfig,
        },
        type,
        generationFns,
      );
      generatedProxyList.push(proxy);
    }
  }

  return generatedProxyList;
};
