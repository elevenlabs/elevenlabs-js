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
import { BusinessProfileClient } from '../../../../../../../../src/api/resources/reception/resources/businessProfile/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('BusinessProfileClient (wire)', () => {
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
            business_name: 'test-value',
            business_country: 'test-value',
            business_description: 'test-value',
            timezone: 'test-value',
            currency: 'USD',
            operating_hours: {
              hours: { key: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }] },
              timezone: 'test-value',
            },
            tool_call_sound: 'typing',
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
            workspace_now: {
              today: { year: 2026, month: 1, day: 1 },
              hour: 0,
              minute: 0,
              fetched_at_ms: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BusinessProfileClient({ baseUrl } as BaseClientOptions);
    const result = await service.get({ xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      businessName: 'test-value',
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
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

    const service = new BusinessProfileClient({ baseUrl } as BaseClientOptions);

    await expect(service.get({ xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get({ xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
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
            business_name: 'test-value',
            business_country: 'test-value',
            business_description: 'test-value',
            timezone: 'test-value',
            currency: 'USD',
            operating_hours: {
              hours: { key: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }] },
              timezone: 'test-value',
            },
            tool_call_sound: 'typing',
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
            workspace_now: {
              today: { year: 2026, month: 1, day: 1 },
              hour: 0,
              minute: 0,
              fetched_at_ms: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BusinessProfileClient({ baseUrl } as BaseClientOptions);
    const result = await service.update({
      ...{
        businessName: 'test-value',
        businessCountry: 'test-value',
        businessDescription: 'test-value',
        timezone: 'test-value',
        currency: 'USD',
        operatingHours: {
          hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
          timezone: 'test-value',
        },
        toolCallSound: 'typing',
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      business_name: 'test-value',
      business_country: 'test-value',
      business_description: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operating_hours: {
        hours: { key: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }] },
        timezone: 'test-value',
      },
      tool_call_sound: 'typing',
    });
    expect(result).toEqual({
      businessName: 'test-value',
      businessCountry: 'test-value',
      businessDescription: 'test-value',
      timezone: 'test-value',
      currency: 'USD',
      operatingHours: {
        hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
        timezone: 'test-value',
      },
      toolCallSound: 'typing',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      workspaceNow: { today: { year: 2026, month: 1, day: 1 }, hour: 0, minute: 0, fetchedAtMs: 1 },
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

    const service = new BusinessProfileClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update({
        ...{
          businessName: 'test-value',
          businessCountry: 'test-value',
          businessDescription: 'test-value',
          timezone: 'test-value',
          currency: 'USD',
          operatingHours: {
            hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
            timezone: 'test-value',
          },
          toolCallSound: 'typing',
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update({
        ...{
          businessName: 'test-value',
          businessCountry: 'test-value',
          businessDescription: 'test-value',
          timezone: 'test-value',
          currency: 'USD',
          operatingHours: {
            hours: { key: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }] },
            timezone: 'test-value',
          },
          toolCallSound: 'typing',
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
