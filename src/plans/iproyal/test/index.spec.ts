import { generateIPRoyalRotatingProxies, generateIPRoyalStickyProxies } from '..';
import { AuthType, ProxyFormat } from '../../../@types';

const expectStickyProxy = (proxy: string, expected: string[]) => {
  const splitResult = proxy.split(':');

  expect(splitResult[0]).toEqual(expected[0]);
  expect(splitResult[1]).toEqual(expected[1]);
  expect(splitResult[2]).toEqual(expected[2]);
  expect(splitResult[3]).toContain(expected[3]);
  expect(splitResult[3].length).toEqual(46);
};

describe('Generate Iproyal Proxies', () => {
  const commonConfig = {
    host: 'testhost',
    password: 'testpw',
    domain: 'test',
    port: 12321,
    euPort: 12323,
    username: 'testuname',
  };
  describe('generateIproyalStickyProxies()', () => {
    it('should generate a sticky proxy', () => {
      const proxy = generateIPRoyalStickyProxies({
        ...commonConfig,
        country: 'US',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expectStickyProxy(proxy, ['testhost.test', '12321', 'testuname', 'testpw-country-us_session']);
    });

    it('should generate a sticky proxy for country belongs to eu region', () => {
      const proxy = generateIPRoyalStickyProxies({
        ...commonConfig,
        country: 'GR',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expectStickyProxy(proxy, ['testhosteu.test', '12323', 'testuname', 'testpw-country-gr_session']);
    });
    it('should generate a socks sticky proxy', () => {
      const proxy = generateIPRoyalStickyProxies({
        ...commonConfig,
        country: 'US',
        proxyFormat: ProxyFormat.DEFAULT,
        socksHost: 'socksiproyal',
        socksPort: 12324,
        authType: AuthType.SOCKS5,
      });

      expectStickyProxy(proxy, ['socksiproyal.test', '12324', 'testuname', 'testpw-country-us_session']);
    });
    it('should generate a socks sticky proxy for country belongs to eu region', () => {
      const proxy = generateIPRoyalStickyProxies({
        ...commonConfig,
        country: 'GR',
        proxyFormat: ProxyFormat.DEFAULT,
        socksHost: 'socksiproyal',
        authType: AuthType.SOCKS5,
      });

      expectStickyProxy(proxy, ['socksiproyaleu.test', '12326', 'testuname', 'testpw-country-gr_session']);
    });

    it('should generate a sticky proxy with region and no country code', () => {
      const proxy = generateIPRoyalStickyProxies({
        ...commonConfig,
        country: 'GR',
        region: 'europe',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toMatch(/^testhost\.test:12321:testuname:testpw-region-europe_session-.{8}_lifetime-1h$/);
      expect(proxy).not.toContain('country-');
    });

    it('should ignore city and state when region is set for a sticky proxy', () => {
      const proxy = generateIPRoyalStickyProxies({
        ...commonConfig,
        country: 'US',
        city: 'dallas',
        state: 'texas',
        region: 'europe',
        sessionDuration: 30,
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toMatch(/^testhost\.test:12321:testuname:testpw-region-europe_session-.{8}_lifetime-30m$/);
    });

    it('should generate a socks sticky proxy with region on the default socks host', () => {
      const proxy = generateIPRoyalStickyProxies({
        ...commonConfig,
        country: 'GR',
        region: 'europe',
        proxyFormat: ProxyFormat.DEFAULT,
        socksHost: 'socksiproyal',
        authType: AuthType.SOCKS5,
      });

      expect(proxy).toMatch(/^socksiproyal\.test:12324:testuname:testpw-region-europe_session-.{8}_lifetime-1h$/);
    });
  });

  describe('generateIproyalRotatingProxies()', () => {
    it('should generate a rotating proxy in DEFAULT format', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'US',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toEqual('testhost.test:12321:testuname:testpw-country-us');
    });

    it('should generate rotating proxy for EU countries', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        euHost: 'testeu',
        country: 'DE',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toEqual('testeu.test:12323:testuname:testpw-country-de');
    });

    it('should generate a rotating proxy in FORMAT_1 format', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'US',
        proxyFormat: ProxyFormat.FORMAT_1,
      });

      expect(proxy).toEqual('testuname:testpw-country-us:testhost.test:12321');
    });

    it('should generate a rotating proxy in FORMAT_2 format', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'US',
        proxyFormat: ProxyFormat.FORMAT_2,
      });

      expect(proxy).toEqual('testuname:testpw-country-us@testhost.test:12321');
    });

    it('should generate a rotating proxy in DEFAULT format for country belongs to eu region', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'GR',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toEqual('testhosteu.test:12323:testuname:testpw-country-gr');
    });

    it('should generate a rotating proxy in DEFAULT format for country belongs to eu region and streaming is true', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        streaming: true,
        country: 'GR',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toEqual('testhosteu.test:12323:testuname:testpw-country-gr_streaming-1');
    });
    it('should generate a socks sticky proxy for country belongs to eu region', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'GR',
        proxyFormat: ProxyFormat.DEFAULT,
        socksHost: 'socksiproyal',
        authType: AuthType.SOCKS5,
      });

      expect(proxy).toEqual('socksiproyaleu.test:12326:testuname:testpw-country-gr');
    });

    it('should generate a rotating proxy with region and no country code', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'GR',
        region: 'europe',
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toEqual('testhost.test:12321:testuname:testpw-region-europe');
    });

    it('should generate a rotating proxy with region in FORMAT_2 format', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'US',
        state: 'texas',
        region: 'europe',
        proxyFormat: ProxyFormat.FORMAT_2,
      });

      expect(proxy).toEqual('testuname:testpw-region-europe@testhost.test:12321');
    });

    it('should keep extra options after region for a rotating proxy', () => {
      const proxy = generateIPRoyalRotatingProxies({
        ...commonConfig,
        country: 'US',
        region: 'europe',
        streaming: true,
        proxyFormat: ProxyFormat.DEFAULT,
      });

      expect(proxy).toEqual('testhost.test:12321:testuname:testpw-region-europe_streaming-1');
    });
  });
});
