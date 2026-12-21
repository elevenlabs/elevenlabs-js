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
import { PhoneNumbersClient } from '../../../../../../../../src/api/resources/reception/resources/phoneNumbers/client/Client';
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
              is_byo: true,
              provider: 'twilio',
              nanp_area_code: 1,
              customer_facing_agent_id: 'test-value',
              deactivated_at_unix: 1,
              deactivation_reason: 'tier_downgrade',
              regulatory_status: 'held',
              regulatory_number_type: 'local',
              regulatory_country: 'test-value',
              id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
              is_active: true,
              accepts_public_calls: true,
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
    const result = await service.list({ xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual([
      {
        phoneNumber: 'test-value',
        isByo: true,
        provider: 'twilio',
        nanpAreaCode: 1,
        customerFacingAgentId: 'test-value',
        deactivatedAtUnix: 1,
        deactivationReason: 'tier_downgrade',
        regulatoryStatus: 'held',
        regulatoryNumberType: 'local',
        regulatoryCountry: 'test-value',
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        isActive: true,
        acceptsPublicCalls: true,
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

    await expect(service.list({ xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list({ xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            phone_number: 'test-value',
            is_byo: true,
            provider: 'twilio',
            nanp_area_code: 1,
            customer_facing_agent_id: 'test-value',
            deactivated_at_unix: 1,
            deactivation_reason: 'tier_downgrade',
            regulatory_status: 'held',
            regulatory_number_type: 'local',
            regulatory_country: 'test-value',
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
            is_active: true,
            accepts_public_calls: true,
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      ...{
        customerFacingAgentId: 'test-value',
        areaCodes: ['test-value'],
        numberType: 'local',
        idempotencyKey: 'test-value',
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      customer_facing_agent_id: 'test-value',
      area_codes: ['test-value'],
      number_type: 'local',
      idempotency_key: 'test-value',
    });
    expect(result).toEqual({
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    });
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
        ...{
          customerFacingAgentId: 'test-value',
          areaCodes: ['test-value'],
          numberType: 'local',
          idempotencyKey: 'test-value',
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        ...{
          customerFacingAgentId: 'test-value',
          areaCodes: ['test-value'],
          numberType: 'local',
          idempotencyKey: 'test-value',
        },
        xiWorkspaceId: 'test-value',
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
        return new Response(
          JSON.stringify({
            phone_number: 'test-value',
            is_byo: true,
            provider: 'twilio',
            nanp_area_code: 1,
            customer_facing_agent_id: 'test-value',
            deactivated_at_unix: 1,
            deactivation_reason: 'tier_downgrade',
            regulatory_status: 'held',
            regulatory_number_type: 'local',
            regulatory_country: 'test-value',
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
            is_active: true,
            accepts_public_calls: true,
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
      ...{ customerFacingAgentId: 'test-value' },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ customer_facing_agent_id: 'test-value' });
    expect(result).toEqual({
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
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
        ...{ customerFacingAgentId: 'test-value' },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        ...{ customerFacingAgentId: 'test-value' },
        xiWorkspaceId: 'test-value',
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
        return new Response(null, { status: 204 });
      }),
    );

    const service = new PhoneNumbersClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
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

    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
