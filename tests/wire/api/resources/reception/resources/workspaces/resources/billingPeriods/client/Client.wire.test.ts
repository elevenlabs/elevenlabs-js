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
import { BillingPeriodsClient } from '../../../../../../../../../../src/api/resources/reception/resources/workspaces/resources/billingPeriods/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('BillingPeriodsClient (wire)', () => {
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
            workspaces: [
              {
                workspace_id: 'test-value',
                business_name: 'test-value',
                metadata: { key: 'test-value' },
                periods: [
                  {
                    billing_cycle_id: 'test-value',
                    billing_period: 'monthly_period',
                    start_unix: 1,
                    end_unix: 1,
                    closed_by: 'new_subscription',
                    tier: {
                      tier_id: 'test-value',
                      tier_name: 'test-value',
                      credits: 1,
                      channel_pools: [{ channels: ['phone'], included_units: 1 }],
                    },
                    counters: {
                      credits_used: 1,
                      overage_credits: 1,
                      channel_pools: [{ channels: ['phone'], units_used: 1 }],
                    },
                  },
                ],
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

    const service = new BillingPeriodsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      periods: 1,
      endedAfterUnix: 0,
      cursor: 'test-value',
      pageSize: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('periods')).toBe('1');
    expect(parsedUrl.searchParams.get('ended_after_unix')).toBe('0');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(result).toEqual({
      workspaces: [
        {
          workspaceId: 'test-value',
          businessName: 'test-value',
          metadata: { key: 'test-value' },
          periods: [
            {
              billingCycleId: 'test-value',
              billingPeriod: 'monthly_period',
              startUnix: 1,
              endUnix: 1,
              closedBy: 'new_subscription',
              tier: {
                tierId: 'test-value',
                tierName: 'test-value',
                credits: 1,
                channelPools: [{ channels: ['phone'], includedUnits: 1 }],
              },
              counters: {
                creditsUsed: 1,
                overageCredits: 1,
                channelPools: [{ channels: ['phone'], unitsUsed: 1 }],
              },
            },
          ],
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

    const service = new BillingPeriodsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ periods: 1, endedAfterUnix: 0, cursor: 'test-value', pageSize: 1 }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ periods: 1, endedAfterUnix: 0, cursor: 'test-value', pageSize: 1 }),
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
            workspace_id: 'test-value',
            business_name: 'test-value',
            metadata: { key: 'test-value' },
            periods: [
              {
                billing_cycle_id: 'test-value',
                billing_period: 'monthly_period',
                start_unix: 1,
                end_unix: 1,
                closed_by: 'new_subscription',
                tier: {
                  tier_id: 'test-value',
                  tier_name: 'test-value',
                  credits: 1,
                  channel_pools: [{ channels: ['phone'], included_units: 1 }],
                },
                counters: {
                  credits_used: 1,
                  overage_credits: 1,
                  channel_pools: [{ channels: ['phone'], units_used: 1 }],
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

    const service = new BillingPeriodsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { periods: 1, endedAfterUnix: 0 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('periods')).toBe('1');
    expect(parsedUrl.searchParams.get('ended_after_unix')).toBe('0');
    expect(result).toEqual({
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
      periods: [
        {
          billingCycleId: 'test-value',
          billingPeriod: 'monthly_period',
          startUnix: 1,
          endUnix: 1,
          closedBy: 'new_subscription',
          tier: {
            tierId: 'test-value',
            tierName: 'test-value',
            credits: 1,
            channelPools: [{ channels: ['phone'], includedUnits: 1 }],
          },
          counters: {
            creditsUsed: 1,
            overageCredits: 1,
            channelPools: [{ channels: ['phone'], unitsUsed: 1 }],
          },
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

    const service = new BillingPeriodsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.get('test-value', { periods: 1, endedAfterUnix: 0 }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.get('test-value', { periods: 1, endedAfterUnix: 0 }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
