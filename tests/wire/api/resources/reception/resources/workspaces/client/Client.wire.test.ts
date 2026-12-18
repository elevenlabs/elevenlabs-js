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
import { WorkspacesClient } from '../../../../../../../../src/api/resources/reception/resources/workspaces/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('WorkspacesClient (wire)', () => {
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
                billing_tier: 'test-value',
                receptionist_count: 1,
                calls_last_30_days: 1,
                created_at_unix: 1,
                subscription: {
                  tier_id: 'test-value',
                  subscription_price_usd: 1,
                  billing_period: 'monthly_period',
                  billing_period_end_unix: 1,
                  cancel_at_unix: 1,
                  pending_downgrade_tier: 'test-value',
                  pending_downgrade_at_unix: 1,
                },
                charge_customer: true,
                can_delete: true,
                has_payment_issue: true,
                owner_email: 'test-value',
                onboarding_completed_at_unix: 1,
                metadata: { key: 'test-value' },
              },
            ],
            total: 1,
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

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      search: 'test-value',
      sort: 'newest',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort')).toBe('newest');
    expect(result).toEqual({
      workspaces: [
        {
          workspaceId: 'test-value',
          businessName: 'test-value',
          billingTier: 'test-value',
          receptionistCount: 1,
          callsLast30Days: 1,
          createdAtUnix: 1,
          subscription: {
            tierId: 'test-value',
            subscriptionPriceUsd: 1,
            billingPeriod: 'monthly_period',
            billingPeriodEndUnix: 1,
            cancelAtUnix: 1,
            pendingDowngradeTier: 'test-value',
            pendingDowngradeAtUnix: 1,
          },
          chargeCustomer: true,
          canDelete: true,
          hasPaymentIssue: true,
          ownerEmail: 'test-value',
          onboardingCompletedAtUnix: 1,
          metadata: { key: 'test-value' },
        },
      ],
      total: 1,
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

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ cursor: 'test-value', pageSize: 1, search: 'test-value', sort: 'newest' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ cursor: 'test-value', pageSize: 1, search: 'test-value', sort: 'newest' }),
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
            workspace_id: 'test-value',
            business_name: 'test-value',
            billing_tier: 'test-value',
            receptionist_count: 1,
            calls_last_30_days: 1,
            created_at_unix: 1,
            subscription: {
              tier_id: 'test-value',
              subscription_price_usd: 1,
              billing_period: 'monthly_period',
              billing_period_end_unix: 1,
              cancel_at_unix: 1,
              pending_downgrade_tier: 'test-value',
              pending_downgrade_at_unix: 1,
            },
            charge_customer: true,
            can_delete: true,
            has_payment_issue: true,
            owner_email: 'test-value',
            onboarding_completed_at_unix: 1,
            metadata: { key: 'test-value' },
            member_results: [
              { email: 'test-value', outcome: 'invited', error_status: 'test-value' },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      businessName: 'test-value',
      vertical: 'salon_barbershop',
      businessCountry: 'test-value',
      language: 'test-value',
      templateId: 'test-value',
      chargeCustomer: true,
      subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
      phoneNumber: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      completeOnboarding: true,
      metadata: { key: 'test-value' },
      idempotencyKey: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      business_name: 'test-value',
      vertical: 'salon_barbershop',
      business_country: 'test-value',
      language: 'test-value',
      template_id: 'test-value',
      charge_customer: true,
      subscription: { tier_id: 'test-value', billing_period: 'monthly_period' },
      phone_number: 'test-value',
      members: [{ email: 'test-value', role: 'workspace_admin' }],
      complete_onboarding: true,
      metadata: { key: 'test-value' },
      idempotency_key: 'test-value',
    });
    expect(result).toEqual({
      workspaceId: 'test-value',
      businessName: 'test-value',
      billingTier: 'test-value',
      receptionistCount: 1,
      callsLast30Days: 1,
      createdAtUnix: 1,
      subscription: {
        tierId: 'test-value',
        subscriptionPriceUsd: 1,
        billingPeriod: 'monthly_period',
        billingPeriodEndUnix: 1,
        cancelAtUnix: 1,
        pendingDowngradeTier: 'test-value',
        pendingDowngradeAtUnix: 1,
      },
      chargeCustomer: true,
      canDelete: true,
      hasPaymentIssue: true,
      ownerEmail: 'test-value',
      onboardingCompletedAtUnix: 1,
      metadata: { key: 'test-value' },
      memberResults: [{ email: 'test-value', outcome: 'invited', errorStatus: 'test-value' }],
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

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        businessName: 'test-value',
        vertical: 'salon_barbershop',
        businessCountry: 'test-value',
        language: 'test-value',
        templateId: 'test-value',
        chargeCustomer: true,
        subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
        phoneNumber: 'test-value',
        members: [{ email: 'test-value', role: 'workspace_admin' }],
        completeOnboarding: true,
        metadata: { key: 'test-value' },
        idempotencyKey: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        businessName: 'test-value',
        vertical: 'salon_barbershop',
        businessCountry: 'test-value',
        language: 'test-value',
        templateId: 'test-value',
        chargeCustomer: true,
        subscription: { tierId: 'test-value', billingPeriod: 'monthly_period' },
        phoneNumber: 'test-value',
        members: [{ email: 'test-value', role: 'workspace_admin' }],
        completeOnboarding: true,
        metadata: { key: 'test-value' },
        idempotencyKey: 'test-value',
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
            workspace_id: 'test-value',
            business_name: 'test-value',
            billing_tier: 'test-value',
            receptionist_count: 1,
            calls_last_30_days: 1,
            created_at_unix: 1,
            subscription: {
              tier_id: 'test-value',
              subscription_price_usd: 1,
              billing_period: 'monthly_period',
              billing_period_end_unix: 1,
              cancel_at_unix: 1,
              pending_downgrade_tier: 'test-value',
              pending_downgrade_at_unix: 1,
            },
            charge_customer: true,
            can_delete: true,
            has_payment_issue: true,
            owner_email: 'test-value',
            onboarding_completed_at_unix: 1,
            metadata: { key: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', { metadata: { key: 'test-value' } });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ metadata: { key: 'test-value' } });
    expect(result).toEqual({
      workspaceId: 'test-value',
      businessName: 'test-value',
      billingTier: 'test-value',
      receptionistCount: 1,
      callsLast30Days: 1,
      createdAtUnix: 1,
      subscription: {
        tierId: 'test-value',
        subscriptionPriceUsd: 1,
        billingPeriod: 'monthly_period',
        billingPeriodEndUnix: 1,
        cancelAtUnix: 1,
        pendingDowngradeTier: 'test-value',
        pendingDowngradeAtUnix: 1,
      },
      chargeCustomer: true,
      canDelete: true,
      hasPaymentIssue: true,
      ownerEmail: 'test-value',
      onboardingCompletedAtUnix: 1,
      metadata: { key: 'test-value' },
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

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', { metadata: { key: 'test-value' } }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', { metadata: { key: 'test-value' } }),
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
        return new Response(JSON.stringify({ workspace_id: 'test-value', is_deleted: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ workspaceId: 'test-value', isDeleted: true });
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

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('completeOnboarding sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            onboarding_completed_at_unix: 1,
            customer_facing_agent_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);
    const result = await service.completeOnboarding('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ onboardingCompletedAtUnix: 1, customerFacingAgentId: 'test-value' });
  });

  it('completeOnboarding decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WorkspacesClient({ baseUrl } as BaseClientOptions);

    await expect(service.completeOnboarding('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.completeOnboarding('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
