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
import { BillingClient } from '../../../../../../../../src/api/resources/reception/resources/billing/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('BillingClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('listInvoices sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            invoices: [
              {
                invoice_id: 'test-value',
                workspace_id: 'test-value',
                workspace_name: 'test-value',
                status: 'paid',
                amount_cents: 1,
                currency: 'test-value',
                created_unix: 1,
                paid_unix: 1,
                pay_url: 'test-value',
                pdf_url: 'test-value',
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

    const service = new BillingClient({ baseUrl } as BaseClientOptions);
    const result = await service.listInvoices({ cursor: 'test-value', pageSize: 1 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(result).toEqual({
      invoices: [
        {
          invoiceId: 'test-value',
          workspaceId: 'test-value',
          workspaceName: 'test-value',
          status: 'paid',
          amountCents: 1,
          currency: 'test-value',
          createdUnix: 1,
          paidUnix: 1,
          payUrl: 'test-value',
          pdfUrl: 'test-value',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('listInvoices decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BillingClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.listInvoices({ cursor: 'test-value', pageSize: 1 }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.listInvoices({ cursor: 'test-value', pageSize: 1 })).rejects.toMatchObject(
      { body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] } },
    );
  });

  it('getInvoice sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            invoice_id: 'test-value',
            workspace_id: 'test-value',
            workspace_name: 'test-value',
            status: 'paid',
            amount_cents: 1,
            currency: 'test-value',
            created_unix: 1,
            paid_unix: 1,
            pay_url: 'test-value',
            pdf_url: 'test-value',
            lines: [
              {
                kind: 'plan',
                description: 'test-value',
                quantity: 1,
                amount_cents: 1,
                period_start_unix: 1,
                period_end_unix: 1,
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

    const service = new BillingClient({ baseUrl } as BaseClientOptions);
    const result = await service.getInvoice('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      invoiceId: 'test-value',
      workspaceId: 'test-value',
      workspaceName: 'test-value',
      status: 'paid',
      amountCents: 1,
      currency: 'test-value',
      createdUnix: 1,
      paidUnix: 1,
      payUrl: 'test-value',
      pdfUrl: 'test-value',
      lines: [
        {
          kind: 'plan',
          description: 'test-value',
          quantity: 1,
          amountCents: 1,
          periodStartUnix: 1,
          periodEndUnix: 1,
        },
      ],
    });
  });

  it('getInvoice decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BillingClient({ baseUrl } as BaseClientOptions);

    await expect(service.getInvoice('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.getInvoice('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('listUpcomingPayments sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            payments: [
              {
                workspace_id: 'test-value',
                workspace_name: 'test-value',
                subscription: {
                  tier_id: 'test-value',
                  subscription_price_usd: 1,
                  billing_period: 'monthly_period',
                  billing_period_end_unix: 1,
                  cancel_at_unix: 1,
                  pending_downgrade_tier: 'test-value',
                  pending_downgrade_at_unix: 1,
                },
                plan_usd: 1,
                overage_so_far_usd: 1,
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

    const service = new BillingClient({ baseUrl } as BaseClientOptions);
    const result = await service.listUpcomingPayments();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      payments: [
        {
          workspaceId: 'test-value',
          workspaceName: 'test-value',
          subscription: {
            tierId: 'test-value',
            subscriptionPriceUsd: 1,
            billingPeriod: 'monthly_period',
            billingPeriodEndUnix: 1,
            cancelAtUnix: 1,
            pendingDowngradeTier: 'test-value',
            pendingDowngradeAtUnix: 1,
          },
          planUsd: 1,
          overageSoFarUsd: 1,
        },
      ],
    });
  });

  it('listUpcomingPayments decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BillingClient({ baseUrl } as BaseClientOptions);

    await expect(service.listUpcomingPayments()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.listUpcomingPayments()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
