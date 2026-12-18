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
import { TiersClient } from '../../../../../../../../src/api/resources/reception/resources/tiers/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TiersClient (wire)', () => {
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
              tier_id: 'test-value',
              display_name: 'test-value',
              currency: 'USD',
              tier_economics: {
                monthly_price_usd: 1,
                annual_price_usd: 1,
                included_minutes_per_month: 1,
                channel_pools: [
                  { channels: ['phone'], included_units: 0, overage_price_per_unit_usd: 0 },
                ],
                overage_price_per_minute_usd: 1,
                max_phone_numbers: 1,
                concurrent_calls: 1,
                max_active_locations: 1,
                max_customer_facing_agents: 1,
                max_team_members: 1,
                assistant_daily_messages: 1,
              },
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TiersClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual([
      {
        tierId: 'test-value',
        displayName: 'test-value',
        currency: 'USD',
        tierEconomics: {
          monthlyPriceUsd: 1,
          annualPriceUsd: 1,
          includedMinutesPerMonth: 1,
          channelPools: [{ channels: ['phone'], includedUnits: 0, overagePricePerUnitUsd: 0 }],
          overagePricePerMinuteUsd: 1,
          maxPhoneNumbers: 1,
          concurrentCalls: 1,
          maxActiveLocations: 1,
          maxCustomerFacingAgents: 1,
          maxTeamMembers: 1,
          assistantDailyMessages: 1,
        },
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

    const service = new TiersClient({ baseUrl } as BaseClientOptions);

    await expect(service.list()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
