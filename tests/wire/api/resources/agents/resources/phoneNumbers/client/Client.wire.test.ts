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
import { PhoneNumbersClient } from '../../../../../../../../src/api/resources/agents/resources/phoneNumbers/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('PhoneNumbersClient (wire)', () => {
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
          JSON.stringify([
            {
              phone_number: 'test-value',
              label: 'test-value',
              supports_inbound: true,
              supports_outbound: true,
              phone_number_id: 'test-value',
              assigned_agent: {
                agent_id: 'test-value',
                agent_name: 'test-value',
                environment: 'test-value',
                branch_id: 'test-value',
              },
              provider: 'twilio',
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      provider: 'twilio',
      agentId: 'test-value',
      branchId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('provider')).toBe('twilio');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(result).toEqual([
      {
        phoneNumber: 'test-value',
        label: 'test-value',
        supportsInbound: true,
        supportsOutbound: true,
        phoneNumberId: 'test-value',
        assignedAgent: {
          agentId: 'test-value',
          agentName: 'test-value',
          environment: 'test-value',
          branchId: 'test-value',
        },
        provider: 'twilio',
      },
    ]);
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ provider: 'twilio', agentId: 'test-value', branchId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ provider: 'twilio', agentId: 'test-value', branchId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ phone_number_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      agentId: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      accountAuthToken: 'test-value',
      regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
      enableSms: true,
      provider: 'twilio',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      phone_number: 'test-value',
      label: 'test-value',
      supports_inbound: true,
      supports_outbound: true,
      agent_id: 'test-value',
      sid: 'test-value',
      token: 'test-value',
      account_auth_token: 'test-value',
      region_config: { region_id: 'us1', token: 'test-value', edge_location: 'ashburn' },
      enable_sms: true,
      provider: 'twilio',
    });
    expect(result).toEqual({ phoneNumberId: 'test-value' });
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        phoneNumber: 'test-value',
        label: 'test-value',
        supportsInbound: true,
        supportsOutbound: true,
        agentId: 'test-value',
        sid: 'test-value',
        token: 'test-value',
        accountAuthToken: 'test-value',
        regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
        enableSms: true,
        provider: 'twilio',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        phoneNumber: 'test-value',
        label: 'test-value',
        supportsInbound: true,
        supportsOutbound: true,
        agentId: 'test-value',
        sid: 'test-value',
        token: 'test-value',
        accountAuthToken: 'test-value',
        regionConfig: { regionId: 'us1', token: 'test-value', edgeLocation: 'ashburn' },
        enableSms: true,
        provider: 'twilio',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            phone_number: 'test-value',
            label: 'test-value',
            supports_inbound: true,
            supports_outbound: true,
            phone_number_id: 'test-value',
            assigned_agent: {
              agent_id: 'test-value',
              agent_name: 'test-value',
              environment: 'test-value',
              branch_id: 'test-value',
            },
            provider: 'twilio',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      provider: 'twilio',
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);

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
        return new Response(
          JSON.stringify({
            phone_number: 'test-value',
            label: 'test-value',
            supports_inbound: true,
            supports_outbound: true,
            phone_number_id: 'test-value',
            assigned_agent: {
              agent_id: 'test-value',
              agent_name: 'test-value',
              environment: 'test-value',
              branch_id: 'test-value',
            },
            provider: 'twilio',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      agentId: 'test-value',
      label: 'test-value',
      inboundTrunkConfig: {
        allowedAddresses: ['test-value'],
        allowedNumbers: ['test-value'],
        mediaEncryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remoteDomains: ['test-value'],
        attributesToHeaders: { key: 'test-value' },
      },
      outboundTrunkConfig: {
        address: 'test-value',
        transport: 'auto',
        mediaEncryption: 'disabled',
        headers: { key: 'test-value' },
        attributesToHeaders: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabledCodecs: ['G722/8000'],
      },
      livekitStack: 'standard',
      storeSipMessages: true,
      environment: 'test-value',
      branchId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      agent_id: 'test-value',
      label: 'test-value',
      inbound_trunk_config: {
        allowed_addresses: ['test-value'],
        allowed_numbers: ['test-value'],
        media_encryption: 'disabled',
        credentials: { username: 'test-value', password: 'test-value' },
        remote_domains: ['test-value'],
        attributes_to_headers: { key: 'test-value' },
      },
      outbound_trunk_config: {
        address: 'test-value',
        transport: 'auto',
        media_encryption: 'disabled',
        headers: { key: 'test-value' },
        attributes_to_headers: { key: 'test-value' },
        credentials: { username: 'test-value', password: 'test-value' },
        enabled_codecs: ['G722/8000'],
      },
      livekit_stack: 'standard',
      store_sip_messages: true,
      environment: 'test-value',
      branch_id: 'test-value',
    });
    expect(result).toEqual({
      phoneNumber: 'test-value',
      label: 'test-value',
      supportsInbound: true,
      supportsOutbound: true,
      phoneNumberId: 'test-value',
      assignedAgent: {
        agentId: 'test-value',
        agentName: 'test-value',
        environment: 'test-value',
        branchId: 'test-value',
      },
      provider: 'twilio',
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        agentId: 'test-value',
        label: 'test-value',
        inboundTrunkConfig: {
          allowedAddresses: ['test-value'],
          allowedNumbers: ['test-value'],
          mediaEncryption: 'disabled',
          credentials: { username: 'test-value', password: 'test-value' },
          remoteDomains: ['test-value'],
          attributesToHeaders: { key: 'test-value' },
        },
        outboundTrunkConfig: {
          address: 'test-value',
          transport: 'auto',
          mediaEncryption: 'disabled',
          headers: { key: 'test-value' },
          attributesToHeaders: { key: 'test-value' },
          credentials: { username: 'test-value', password: 'test-value' },
          enabledCodecs: ['G722/8000'],
        },
        livekitStack: 'standard',
        storeSipMessages: true,
        environment: 'test-value',
        branchId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        agentId: 'test-value',
        label: 'test-value',
        inboundTrunkConfig: {
          allowedAddresses: ['test-value'],
          allowedNumbers: ['test-value'],
          mediaEncryption: 'disabled',
          credentials: { username: 'test-value', password: 'test-value' },
          remoteDomains: ['test-value'],
          attributesToHeaders: { key: 'test-value' },
        },
        outboundTrunkConfig: {
          address: 'test-value',
          transport: 'auto',
          mediaEncryption: 'disabled',
          headers: { key: 'test-value' },
          attributesToHeaders: { key: 'test-value' },
          credentials: { username: 'test-value', password: 'test-value' },
          enabledCodecs: ['G722/8000'],
        },
        livekitStack: 'standard',
        storeSipMessages: true,
        environment: 'test-value',
        branchId: 'test-value',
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('listV2 sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            phone_numbers: [
              {
                phone_number: 'test-value',
                label: 'test-value',
                supports_inbound: true,
                supports_outbound: true,
                phone_number_id: 'test-value',
                provider: 'twilio',
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    const result = await service.listV2({
      pageSize: 1,
      search: 'test-value',
      label: 'test-value',
      phoneNumber: 'test-value',
      provider: 'twilio',
      supportsOutbound: true,
      agentId: 'test-value',
      branchId: 'test-value',
      sortBy: 'label',
      sortDirection: 'asc',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('label')).toBe('test-value');
    expect(parsedUrl.searchParams.get('phone_number')).toBe('test-value');
    expect(parsedUrl.searchParams.get('provider')).toBe('twilio');
    expect(parsedUrl.searchParams.get('supports_outbound')).toBe('true');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('label');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      phoneNumbers: [
        {
          phoneNumber: 'test-value',
          label: 'test-value',
          supportsInbound: true,
          supportsOutbound: true,
          phoneNumberId: 'test-value',
          provider: 'twilio',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('listV2 decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.listV2({
        pageSize: 1,
        search: 'test-value',
        label: 'test-value',
        phoneNumber: 'test-value',
        provider: 'twilio',
        supportsOutbound: true,
        agentId: 'test-value',
        branchId: 'test-value',
        sortBy: 'label',
        sortDirection: 'asc',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.listV2({
        pageSize: 1,
        search: 'test-value',
        label: 'test-value',
        phoneNumber: 'test-value',
        provider: 'twilio',
        supportsOutbound: true,
        agentId: 'test-value',
        branchId: 'test-value',
        sortBy: 'label',
        sortDirection: 'asc',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getSipMessages sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            sip_messages: [
              {
                call_id: 'test-value',
                phone_numbers: ['test-value'],
                local_address: 'test-value',
                remote_address: 'test-value',
                transport: 'test-value',
                raw_message: 'test-value',
                error_message: 'test-value',
                direction: 'in',
                created_at_unix_micro: 1,
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    const result = await service.getSipMessages('test-value', {
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      sipMessages: [
        {
          callId: 'test-value',
          phoneNumbers: ['test-value'],
          localAddress: 'test-value',
          remoteAddress: 'test-value',
          transport: 'test-value',
          rawMessage: 'test-value',
          errorMessage: 'test-value',
          direction: 'in',
          createdAtUnixMicro: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('getSipMessages decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getSipMessages('test-value', { pageSize: 1, cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getSipMessages('test-value', { pageSize: 1, cursor: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
