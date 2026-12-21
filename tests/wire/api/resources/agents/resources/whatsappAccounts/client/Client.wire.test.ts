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
import { WhatsappAccountsClient } from '../../../../../../../../src/api/resources/agents/resources/whatsappAccounts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('WhatsappAccountsClient (wire)', () => {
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
            business_account_id: 'test-value',
            phone_number_id: 'test-value',
            business_account_name: 'test-value',
            phone_number_name: 'test-value',
            phone_number: 'test-value',
            account_type: 'cloud_api',
            assigned_agent_id: 'test-value',
            enable_messaging: true,
            enable_audio_message_response: true,
            enable_typing_indicator: true,
            assigned_agent_name: 'test-value',
            is_token_expired: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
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

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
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

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      assigned_agent_id: 'test-value',
      enable_messaging: true,
      enable_audio_message_response: true,
      enable_typing_indicator: true,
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

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        assignedAgentId: 'test-value',
        enableMessaging: true,
        enableAudioMessageResponse: true,
        enableTypingIndicator: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        assignedAgentId: 'test-value',
        enableMessaging: true,
        enableAudioMessageResponse: true,
        enableTypingIndicator: true,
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

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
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

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            items: [
              {
                business_account_id: 'test-value',
                phone_number_id: 'test-value',
                business_account_name: 'test-value',
                phone_number_name: 'test-value',
                phone_number: 'test-value',
                account_type: 'cloud_api',
                assigned_agent_id: 'test-value',
                enable_messaging: true,
                enable_audio_message_response: true,
                enable_typing_indicator: true,
                assigned_agent_name: 'test-value',
                is_token_expired: true,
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

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ agentId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(result).toEqual({
      items: [
        {
          businessAccountId: 'test-value',
          phoneNumberId: 'test-value',
          businessAccountName: 'test-value',
          phoneNumberName: 'test-value',
          phoneNumber: 'test-value',
          accountType: 'cloud_api',
          assignedAgentId: 'test-value',
          enableMessaging: true,
          enableAudioMessageResponse: true,
          enableTypingIndicator: true,
          assignedAgentName: 'test-value',
          isTokenExpired: true,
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

    const service = new WhatsappAccountsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list({ agentId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list({ agentId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
