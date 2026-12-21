import { describe, it, expect } from '@jest/globals';
import { BaseService } from '../../../src/services/base-service';
import type { BaseClientOptions } from '../../../src/http/types';

// `getResolvedConfig` is protected, so the suite reaches it through a subclass rather than a cast.
// `deepMerge`/`isPlainObject` are private statics and are covered transitively through the nested
// -override cases below — that is the only path production code reaches them by.
class ConfigProbe extends BaseService {
  // `setConfig` is protected on a fernMode service; the suite sets service-level config from outside.
  public override setConfig(config: Partial<BaseClientOptions>): this {
    return super.setConfig(config);
  }

  resolve(
    methodConfig?: Partial<BaseClientOptions>,
    requestConfig?: Partial<BaseClientOptions>,
  ): BaseClientOptions {
    // The service holds normalized options, which add a `logging` instance to every config; the
    // fixtures below never set one, so it is left out of what the assertions compare.
    const { logging: _logging, ...resolved } = this.getResolvedConfig(methodConfig, requestConfig);
    return resolved as BaseClientOptions;
  }
}

// Cast at the boundary: the config type is generated per-SDK, so these fixtures name keys the
// template cannot know statically. Values are only ever read back through `resolve()`.
const asConfig = (value: Record<string, unknown>): BaseClientOptions =>
  value as unknown as BaseClientOptions;

const probe = (sdkConfig: Record<string, unknown>): ConfigProbe =>
  new ConfigProbe(asConfig(sdkConfig));

// Read side of the same boundary: assertions that reach for a fixture-only key need the resolved
// value widened back to a record, since those keys are absent from the generated config type.
const asRecord = (value: BaseClientOptions): Record<string, unknown> =>
  value as unknown as Record<string, unknown>;

describe('BaseService config resolution', () => {
  it('returns the SDK-level config when no override is supplied', () => {
    const resolved = probe({ baseUrl: 'https://sdk.example.com' }).resolve();

    expect(resolved).toEqual({ baseUrl: 'https://sdk.example.com' });
  });

  it('applies the full precedence chain: request > method > service > sdk', () => {
    const service = probe({ level: 'sdk', fromSdk: true });
    service.setConfig(asConfig({ level: 'service', fromService: true }));

    const resolved = service.resolve(
      asConfig({ level: 'method', fromMethod: true }),
      asConfig({ level: 'request', fromRequest: true }),
    );

    // Highest level wins on the contested key; every level still contributes its own keys.
    expect(resolved).toEqual({
      level: 'request',
      fromSdk: true,
      fromService: true,
      fromMethod: true,
      fromRequest: true,
    });
  });

  it('lets each level override the one below it', () => {
    const service = probe({ level: 'sdk' });
    expect(service.resolve()).toEqual({ level: 'sdk' });

    service.setConfig(asConfig({ level: 'service' }));
    expect(service.resolve()).toEqual({ level: 'service' });
    expect(service.resolve(asConfig({ level: 'method' }))).toEqual({ level: 'method' });
    expect(service.resolve(asConfig({ level: 'method' }), asConfig({ level: 'request' }))).toEqual({
      level: 'request',
    });
  });

  it('deep-merges nested objects so a partial override keeps unoverridden sibling keys', () => {
    const service = probe({ retry: { attempts: 3, delayMs: 100, maxDelayMs: 5000 } });

    const resolved = service.resolve(asConfig({ retry: { attempts: 5 } }));

    expect(resolved).toEqual({ retry: { attempts: 5, delayMs: 100, maxDelayMs: 5000 } });
  });

  it('merges nested objects across every level of the chain', () => {
    const service = probe({ retry: { attempts: 1, delayMs: 100 } });
    service.setConfig(asConfig({ retry: { delayMs: 200 } }));

    const resolved = service.resolve(
      asConfig({ retry: { attempts: 4 } }),
      asConfig({ retry: { maxDelayMs: 9000 } }),
    );

    expect(resolved).toEqual({ retry: { attempts: 4, delayMs: 200, maxDelayMs: 9000 } });
  });

  it('skips override keys explicitly set to undefined so the base value survives', () => {
    const service = probe({ baseUrl: 'https://sdk.example.com', retry: { attempts: 3 } });

    const resolved = service.resolve(
      asConfig({ baseUrl: undefined, retry: { attempts: undefined } }),
    );

    expect(resolved).toEqual({ baseUrl: 'https://sdk.example.com', retry: { attempts: 3 } });
  });

  it('treats null as an explicit clear rather than a skip', () => {
    const resolved = probe({ baseUrl: 'https://sdk.example.com' }).resolve(
      asConfig({ baseUrl: null }),
    );

    expect(resolved).toEqual({ baseUrl: null });
  });

  it('replaces arrays wholesale instead of merging them index-by-index', () => {
    const resolved = probe({ hooks: ['a', 'b', 'c'] }).resolve(asConfig({ hooks: ['z'] }));

    expect(resolved).toEqual({ hooks: ['z'] });
  });

  it('replaces class instances wholesale rather than merging their own properties', () => {
    // `isPlainObject` gates on the prototype, so a non-plain value must be replaced, not merged.
    const base = new URL('https://base.example.com');
    const override = new URL('https://override.example.com');

    const resolved = asRecord(probe({ endpoint: base }).resolve(asConfig({ endpoint: override })));

    expect(resolved.endpoint).toBe(override);
  });

  it('does not mutate the SDK, service, or override config objects', () => {
    const sdkConfig = { retry: { attempts: 3 } };
    const serviceConfig = { retry: { delayMs: 200 } };
    const methodConfig = { retry: { attempts: 9 } };
    const service = probe(sdkConfig);
    service.setConfig(asConfig(serviceConfig));

    service.resolve(asConfig(methodConfig));

    expect(sdkConfig).toEqual({ retry: { attempts: 3 } });
    expect(serviceConfig).toEqual({ retry: { delayMs: 200 } });
    expect(methodConfig).toEqual({ retry: { attempts: 9 } });
  });

  it('resolves repeatedly without carrying state between calls', () => {
    const service = probe({ level: 'sdk' });

    const first = service.resolve(asConfig({ level: 'method' }));
    const second = service.resolve();

    expect(first).toEqual({ level: 'method' });
    expect(second).toEqual({ level: 'sdk' });
  });
});
