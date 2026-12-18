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
import { DeploymentsClient } from '../../../../../../../../src/api/resources/agents/resources/deployments/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('DeploymentsClient (wire)', () => {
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
            meta: { total: 1, page: 1, page_size: 1 },
            results: [
              {
                id: 'test-value',
                traffic_percentage_branch_id_map: { key: 1 },
                deployed_at_unix_secs: 1,
                is_active: true,
                source: 'manual',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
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

    const service = new DeploymentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', { page: 1, pageSize: 1 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page')).toBe('1');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(result).toEqual({
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          id: 'test-value',
          trafficPercentageBranchIdMap: { key: 1 },
          deployedAtUnixSecs: 1,
          isActive: true,
          source: 'manual',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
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

    const service = new DeploymentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list('test-value', { page: 1, pageSize: 1 })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list('test-value', { page: 1, pageSize: 1 })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ traffic_percentage_branch_id_map: { key: 1 } }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DeploymentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      deploymentRequest: {
        requests: [{ branchId: 'test-value', deploymentStrategy: { trafficPercentage: 0 } }],
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      deployment_request: {
        requests: [{ branch_id: 'test-value', deployment_strategy: { traffic_percentage: 0 } }],
      },
    });
    expect(result).toEqual({ trafficPercentageBranchIdMap: { key: 1 } });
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

    const service = new DeploymentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        deploymentRequest: {
          requests: [{ branchId: 'test-value', deploymentStrategy: { trafficPercentage: 0 } }],
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        deploymentRequest: {
          requests: [{ branchId: 'test-value', deploymentStrategy: { trafficPercentage: 0 } }],
        },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
