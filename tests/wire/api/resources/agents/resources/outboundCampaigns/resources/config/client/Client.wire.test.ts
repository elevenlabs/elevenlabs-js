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
import { ConfigClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/config/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ConfigClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            version: 1,
            config: {
              policy: { timezone: 'test-value' },
              agent_policies: { key: { timezone: 'test-value' } },
              whatsapp_voice_policy: { timezone: 'test-value' },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);
    const result = await service.get();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      version: 1,
      config: {
        policy: { timezone: 'test-value' },
        agentPolicies: { key: { timezone: 'test-value' } },
        whatsappVoicePolicy: { timezone: 'test-value' },
      },
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);

    await expect(service.get()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            version: 1,
            config: {
              policy: { timezone: 'test-value' },
              agent_policies: { key: { timezone: 'test-value' } },
              whatsapp_voice_policy: { timezone: 'test-value' },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);
    const result = await service.update({
      expectedVersion: 1,
      config: {
        policy: { timezone: 'test-value' },
        agentPolicies: { key: { timezone: 'test-value' } },
        whatsappVoicePolicy: { timezone: 'test-value' },
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(JSON.parse(init.body as string)).toEqual({
      expected_version: 1,
      config: {
        policy: { timezone: 'test-value' },
        agent_policies: { key: { timezone: 'test-value' } },
        whatsapp_voice_policy: { timezone: 'test-value' },
      },
    });
    expect(result).toEqual({
      version: 1,
      config: {
        policy: { timezone: 'test-value' },
        agentPolicies: { key: { timezone: 'test-value' } },
        whatsappVoicePolicy: { timezone: 'test-value' },
      },
    });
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

    const service = new ConfigClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update({
        expectedVersion: 1,
        config: {
          policy: { timezone: 'test-value' },
          agentPolicies: { key: { timezone: 'test-value' } },
          whatsappVoicePolicy: { timezone: 'test-value' },
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update({
        expectedVersion: 1,
        config: {
          policy: { timezone: 'test-value' },
          agentPolicies: { key: { timezone: 'test-value' } },
          whatsappVoicePolicy: { timezone: 'test-value' },
        },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
