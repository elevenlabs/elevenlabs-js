import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { RulesClient } from '../../../../../../../../src/api/resources/pronunciationDictionaries/resources/rules/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('RulesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('set sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({ id: 'test-value', version_id: 'test-value', version_rules_num: 1 }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new RulesClient({ baseUrl } as BaseClientOptions);
    const result = await service.set('test-value', {
      rules: [
        {
          stringToReplace: 'test-value',
          caseSensitive: true,
          wordBoundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      rules: [
        {
          string_to_replace: 'test-value',
          case_sensitive: true,
          word_boundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
    });
    expect(result).toEqual({ id: 'test-value', versionId: 'test-value', versionRulesNum: 1 });
  });

  it('set decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new RulesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.set('test-value', {
        rules: [
          {
            stringToReplace: 'test-value',
            caseSensitive: true,
            wordBoundaries: true,
            alias: 'test-value',
            type: 'alias',
          },
        ],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.set('test-value', {
        rules: [
          {
            stringToReplace: 'test-value',
            caseSensitive: true,
            wordBoundaries: true,
            alias: 'test-value',
            type: 'alias',
          },
        ],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('add sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({ id: 'test-value', version_id: 'test-value', version_rules_num: 1 }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new RulesClient({ baseUrl } as BaseClientOptions);
    const result = await service.add('test-value', {
      rules: [
        {
          stringToReplace: 'test-value',
          caseSensitive: true,
          wordBoundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      rules: [
        {
          string_to_replace: 'test-value',
          case_sensitive: true,
          word_boundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
    });
    expect(result).toEqual({ id: 'test-value', versionId: 'test-value', versionRulesNum: 1 });
  });

  it('add decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new RulesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.add('test-value', {
        rules: [
          {
            stringToReplace: 'test-value',
            caseSensitive: true,
            wordBoundaries: true,
            alias: 'test-value',
            type: 'alias',
          },
        ],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.add('test-value', {
        rules: [
          {
            stringToReplace: 'test-value',
            caseSensitive: true,
            wordBoundaries: true,
            alias: 'test-value',
            type: 'alias',
          },
        ],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('remove sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({ id: 'test-value', version_id: 'test-value', version_rules_num: 1 }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new RulesClient({ baseUrl } as BaseClientOptions);
    const result = await service.remove('test-value', { ruleStrings: ['test-value'] });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ rule_strings: ['test-value'] });
    expect(result).toEqual({ id: 'test-value', versionId: 'test-value', versionRulesNum: 1 });
  });

  it('remove decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new RulesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.remove('test-value', { ruleStrings: ['test-value'] }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.remove('test-value', { ruleStrings: ['test-value'] }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
