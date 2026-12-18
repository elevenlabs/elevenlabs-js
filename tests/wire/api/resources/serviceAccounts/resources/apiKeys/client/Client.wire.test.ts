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
import { ApiKeysClient } from '../../../../../../../../src/api/resources/serviceAccounts/resources/apiKeys/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ApiKeysClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            'api-keys': [
              {
                name: 'test-value',
                hint: 'test-value',
                key_id: 'test-value',
                service_account_user_id: 'test-value',
                created_at_unix: 1,
                is_disabled: true,
                permissions: ['text_to_speech'],
                disable_reason: 'trial_ended',
                character_limit: 1,
                character_count: 1,
                hashed_xi_api_key: 'test-value',
                allowed_ips: ['test-value'],
                third_party_disable_allowed: true,
                platform_limits: {},
                expires_at_unix: 1,
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      apiKeys: [
        {
          name: 'test-value',
          hint: 'test-value',
          keyId: 'test-value',
          serviceAccountUserId: 'test-value',
          createdAtUnix: 1,
          isDisabled: true,
          permissions: ['text_to_speech'],
          disableReason: 'trial_ended',
          characterLimit: 1,
          characterCount: 1,
          hashedXiApiKey: 'test-value',
          allowedIps: ['test-value'],
          thirdPartyDisableAllowed: true,
          platformLimits: {},
          expiresAtUnix: 1,
        },
      ],
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);

    await expect(service.list('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ 'xi-api-key': 'test-value', key_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      permissions: ['text_to_speech'],
      character_limit: 1,
      allowed_ips: ['test-value'],
      third_party_disable_allowed: true,
      tts_concurrency_limit: 1,
      dubbing_concurrency_limit: 1,
      music_concurrency_limit: 1,
      expires_at_unix: 1,
    });
    expect(result).toEqual({ xiApiKey: 'test-value', keyId: 'test-value' });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        name: 'test-value',
        permissions: ['text_to_speech'],
        characterLimit: 1,
        allowedIps: ['test-value'],
        thirdPartyDisableAllowed: true,
        ttsConcurrencyLimit: 1,
        dubbingConcurrencyLimit: 1,
        musicConcurrencyLimit: 1,
        expiresAtUnix: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        name: 'test-value',
        permissions: ['text_to_speech'],
        characterLimit: 1,
        allowedIps: ['test-value'],
        thirdPartyDisableAllowed: true,
        ttsConcurrencyLimit: 1,
        dubbingConcurrencyLimit: 1,
        musicConcurrencyLimit: 1,
        expiresAtUnix: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', 'test-value', {
      isEnabled: true,
      name: 'test-value',
      permissions: ['text_to_speech'],
      characterLimit: 1,
      allowedIps: ['test-value'],
      thirdPartyDisableAllowed: true,
      ttsConcurrencyLimit: 1,
      dubbingConcurrencyLimit: 1,
      musicConcurrencyLimit: 1,
      expiresAtUnix: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      is_enabled: true,
      name: 'test-value',
      permissions: ['text_to_speech'],
      character_limit: 1,
      allowed_ips: ['test-value'],
      third_party_disable_allowed: true,
      tts_concurrency_limit: 1,
      dubbing_concurrency_limit: 1,
      music_concurrency_limit: 1,
      expires_at_unix: 1,
    });
    expect(result).toEqual({});
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', 'test-value', {
        isEnabled: true,
        name: 'test-value',
        permissions: ['text_to_speech'],
        characterLimit: 1,
        allowedIps: ['test-value'],
        thirdPartyDisableAllowed: true,
        ttsConcurrencyLimit: 1,
        dubbingConcurrencyLimit: 1,
        musicConcurrencyLimit: 1,
        expiresAtUnix: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', 'test-value', {
        isEnabled: true,
        name: 'test-value',
        permissions: ['text_to_speech'],
        characterLimit: 1,
        allowedIps: ['test-value'],
        thirdPartyDisableAllowed: true,
        ttsConcurrencyLimit: 1,
        dubbingConcurrencyLimit: 1,
        musicConcurrencyLimit: 1,
        expiresAtUnix: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('disable sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);
    const result = await service.disable('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('disable decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ApiKeysClient({ baseUrl } as BaseClientOptions);

    await expect(service.disable('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.disable('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
