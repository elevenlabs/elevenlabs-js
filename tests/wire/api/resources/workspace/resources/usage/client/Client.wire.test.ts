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
import { UsageClient } from '../../../../../../../../src/api/resources/workspace/resources/usage/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('UsageClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('getUsageByProductOverTime sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            columns: ['test-value'],
            column_types: ['String'],
            rows: [['test-value']],
            column_units: ['ms'],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new UsageClient({ baseUrl } as BaseClientOptions);
    const result = await service.getUsageByProductOverTime({
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 1,
      groupBy: ['product_type'],
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      timeZone: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      start_time: 1577836800000,
      end_time: 1577836800000,
      interval_seconds: 1,
      group_by: ['product_type'],
      filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
      time_zone: 'test-value',
    });
    expect(result).toEqual({
      columns: ['test-value'],
      columnTypes: ['String'],
      rows: [['test-value']],
      columnUnits: ['ms'],
    });
  });

  it('getUsageByProductOverTime decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new UsageClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getUsageByProductOverTime({
        startTime: 1577836800000,
        endTime: 1577836800000,
        intervalSeconds: 1,
        groupBy: ['product_type'],
        filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
        timeZone: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getUsageByProductOverTime({
        startTime: 1577836800000,
        endTime: 1577836800000,
        intervalSeconds: 1,
        groupBy: ['product_type'],
        filters: [{ column: 'test-value', operation: 'in', values: ['test-value'] }],
        timeZone: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getUsage sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            columns: ['test-value'],
            column_types: ['String'],
            rows: [['test-value']],
            column_units: ['ms'],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new UsageClient({ baseUrl } as BaseClientOptions);
    const result = await service.getUsage({
      startTime: 1577836800000,
      endTime: 1577836800000,
      intervalSeconds: 86400,
      groupBy: ['model'],
      filters: [{ column: 'model', operation: 'eq', values: ['test-value'] }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      start_time: 1577836800000,
      end_time: 1577836800000,
      interval_seconds: 86400,
      group_by: ['model'],
      filters: [{ column: 'model', operation: 'eq', values: ['test-value'] }],
    });
    expect(result).toEqual({
      columns: ['test-value'],
      columnTypes: ['String'],
      rows: [['test-value']],
      columnUnits: ['ms'],
    });
  });

  it('getUsage decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new UsageClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getUsage({
        startTime: 1577836800000,
        endTime: 1577836800000,
        intervalSeconds: 86400,
        groupBy: ['model'],
        filters: [{ column: 'model', operation: 'eq', values: ['test-value'] }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getUsage({
        startTime: 1577836800000,
        endTime: 1577836800000,
        intervalSeconds: 86400,
        groupBy: ['model'],
        filters: [{ column: 'model', operation: 'eq', values: ['test-value'] }],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
