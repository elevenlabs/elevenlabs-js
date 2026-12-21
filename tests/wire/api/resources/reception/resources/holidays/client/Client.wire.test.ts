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
import { HolidaysClient } from '../../../../../../../../src/api/resources/reception/resources/holidays/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('HolidaysClient (wire)', () => {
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
              name: 'test-value',
              start_date: { year: 2026, month: 1, day: 1 },
              end_date: { year: 2026, month: 1, day: 1 },
              holiday_type: 'closed',
              override_hours: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }],
              time_off_type: 'staff',
              resource_id: 'test-value',
              location_id: 'test-value',
              reason: 'test-value',
              id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      xiWorkspaceId: 'test-value',
      startUnix: 1,
      endUnix: 1,
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('start_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('end_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('time_off_type')).toBe('staff');
    expect(parsedUrl.searchParams.get('resource_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('location_id')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual([
      {
        name: 'test-value',
        startDate: { year: 2026, month: 1, day: 1 },
        endDate: { year: 2026, month: 1, day: 1 },
        holidayType: 'closed',
        overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
        timeOffType: 'staff',
        resourceId: 'test-value',
        locationId: 'test-value',
        reason: 'test-value',
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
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

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        xiWorkspaceId: 'test-value',
        startUnix: 1,
        endUnix: 1,
        timeOffType: 'staff',
        resourceId: 'test-value',
        locationId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        xiWorkspaceId: 'test-value',
        startUnix: 1,
        endUnix: 1,
        timeOffType: 'staff',
        resourceId: 'test-value',
        locationId: 'test-value',
      }),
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
        return new Response(
          JSON.stringify({
            name: 'test-value',
            start_date: { year: 2026, month: 1, day: 1 },
            end_date: { year: 2026, month: 1, day: 1 },
            holiday_type: 'closed',
            override_hours: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }],
            time_off_type: 'staff',
            resource_id: 'test-value',
            location_id: 'test-value',
            reason: 'test-value',
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      ...{
        name: 'test-value',
        startDate: { year: 2026, month: 1, day: 1 },
        endDate: { year: 2026, month: 1, day: 1 },
        holidayType: 'closed',
        overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
        timeOffType: 'staff',
        resourceId: 'test-value',
        locationId: 'test-value',
        reason: 'test-value',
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
      name: 'test-value',
      start_date: { year: 2026, month: 1, day: 1 },
      end_date: { year: 2026, month: 1, day: 1 },
      holiday_type: 'closed',
      override_hours: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }],
      time_off_type: 'staff',
      resource_id: 'test-value',
      location_id: 'test-value',
      reason: 'test-value',
    });
    expect(result).toEqual({
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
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

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        ...{
          name: 'test-value',
          startDate: { year: 2026, month: 1, day: 1 },
          endDate: { year: 2026, month: 1, day: 1 },
          holidayType: 'closed',
          overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
          timeOffType: 'staff',
          resourceId: 'test-value',
          locationId: 'test-value',
          reason: 'test-value',
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        ...{
          name: 'test-value',
          startDate: { year: 2026, month: 1, day: 1 },
          endDate: { year: 2026, month: 1, day: 1 },
          holidayType: 'closed',
          overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
          timeOffType: 'staff',
          resourceId: 'test-value',
          locationId: 'test-value',
          reason: 'test-value',
        },
        xiWorkspaceId: 'test-value',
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
            name: 'test-value',
            start_date: { year: 2026, month: 1, day: 1 },
            end_date: { year: 2026, month: 1, day: 1 },
            holiday_type: 'closed',
            override_hours: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }],
            time_off_type: 'staff',
            resource_id: 'test-value',
            location_id: 'test-value',
            reason: 'test-value',
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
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

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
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
            name: 'test-value',
            start_date: { year: 2026, month: 1, day: 1 },
            end_date: { year: 2026, month: 1, day: 1 },
            holiday_type: 'closed',
            override_hours: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }],
            time_off_type: 'staff',
            resource_id: 'test-value',
            location_id: 'test-value',
            reason: 'test-value',
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      ...{
        name: 'test-value',
        startDate: { year: 2026, month: 1, day: 1 },
        endDate: { year: 2026, month: 1, day: 1 },
        holidayType: 'closed',
        overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
        timeOffType: 'staff',
        resourceId: 'test-value',
        locationId: 'test-value',
        reason: 'test-value',
      },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      start_date: { year: 2026, month: 1, day: 1 },
      end_date: { year: 2026, month: 1, day: 1 },
      holiday_type: 'closed',
      override_hours: [{ start_hour: 0, start_minute: 0, end_hour: 0, end_minute: 0 }],
      time_off_type: 'staff',
      resource_id: 'test-value',
      location_id: 'test-value',
      reason: 'test-value',
    });
    expect(result).toEqual({
      name: 'test-value',
      startDate: { year: 2026, month: 1, day: 1 },
      endDate: { year: 2026, month: 1, day: 1 },
      holidayType: 'closed',
      overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
      reason: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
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

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        ...{
          name: 'test-value',
          startDate: { year: 2026, month: 1, day: 1 },
          endDate: { year: 2026, month: 1, day: 1 },
          holidayType: 'closed',
          overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
          timeOffType: 'staff',
          resourceId: 'test-value',
          locationId: 'test-value',
          reason: 'test-value',
        },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        ...{
          name: 'test-value',
          startDate: { year: 2026, month: 1, day: 1 },
          endDate: { year: 2026, month: 1, day: 1 },
          holidayType: 'closed',
          overrideHours: [{ startHour: 0, startMinute: 0, endHour: 0, endMinute: 0 }],
          timeOffType: 'staff',
          resourceId: 'test-value',
          locationId: 'test-value',
          reason: 'test-value',
        },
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
        return new Response(JSON.stringify({ key: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({ key: 'test-value' });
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

    const service = new HolidaysClient({ baseUrl } as BaseClientOptions);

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
