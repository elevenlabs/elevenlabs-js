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
import { BulkOperationsClient } from '../../../../../../../../src/api/resources/reception/resources/bulkOperations/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('BulkOperationsClient (wire)', () => {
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
            bulk_operations: [
              {
                batch_id: 'test-value',
                operation: 'test-value',
                status: 'pending',
                error: { code: 'test-value', message: 'test-value' },
                counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
                created_at_unix: 1,
                updated_at_unix: 1,
                completed_at_unix: 1,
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

    const service = new BulkOperationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ cursor: 'test-value', pageSize: 1 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(result).toEqual({
      bulkOperations: [
        {
          batchId: 'test-value',
          operation: 'test-value',
          status: 'pending',
          error: { code: 'test-value', message: 'test-value' },
          counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
          createdAtUnix: 1,
          updatedAtUnix: 1,
          completedAtUnix: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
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

    const service = new BulkOperationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list({ cursor: 'test-value', pageSize: 1 })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list({ cursor: 'test-value', pageSize: 1 })).rejects.toMatchObject({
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
            batch_id: 'test-value',
            operation: 'test-value',
            status: 'pending',
            error: { code: 'test-value', message: 'test-value' },
            counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
            created_at_unix: 1,
            updated_at_unix: 1,
            completed_at_unix: 1,
            rows: [
              {
                row: 1,
                status: 'pending',
                workspace_id: 'test-value',
                error: { code: 'test-value', message: 'test-value' },
                result: { key: {} },
              },
            ],
          }),
          {
            status: 202,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BulkOperationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      operation: 'test-value',
      idempotencyKey: 'test-value',
      rows: [{ key: {} }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      operation: 'test-value',
      idempotency_key: 'test-value',
      rows: [{ key: {} }],
    });
    expect(result).toEqual({
      batchId: 'test-value',
      operation: 'test-value',
      status: 'pending',
      error: { code: 'test-value', message: 'test-value' },
      counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
      createdAtUnix: 1,
      updatedAtUnix: 1,
      completedAtUnix: 1,
      rows: [
        {
          row: 1,
          status: 'pending',
          workspaceId: 'test-value',
          error: { code: 'test-value', message: 'test-value' },
          result: { key: {} },
        },
      ],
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

    const service = new BulkOperationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        operation: 'test-value',
        idempotencyKey: 'test-value',
        rows: [{ key: {} }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        operation: 'test-value',
        idempotencyKey: 'test-value',
        rows: [{ key: {} }],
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
            batch_id: 'test-value',
            operation: 'test-value',
            status: 'pending',
            error: { code: 'test-value', message: 'test-value' },
            counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
            created_at_unix: 1,
            updated_at_unix: 1,
            completed_at_unix: 1,
            rows: [
              {
                row: 1,
                status: 'pending',
                workspace_id: 'test-value',
                error: { code: 'test-value', message: 'test-value' },
                result: { key: {} },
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

    const service = new BulkOperationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      batchId: 'test-value',
      operation: 'test-value',
      status: 'pending',
      error: { code: 'test-value', message: 'test-value' },
      counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
      createdAtUnix: 1,
      updatedAtUnix: 1,
      completedAtUnix: 1,
      rows: [
        {
          row: 1,
          status: 'pending',
          workspaceId: 'test-value',
          error: { code: 'test-value', message: 'test-value' },
          result: { key: {} },
        },
      ],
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

    const service = new BulkOperationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
