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
import { SubscriptionClient } from '../../../../../../../../src/api/resources/user/resources/subscription/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SubscriptionClient (wire)', () => {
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
            tier: 'test-value',
            character_count: 1,
            character_limit: 1,
            max_character_limit_extension: 1,
            max_credit_limit_extension: 1,
            can_extend_character_limit: true,
            allowed_to_extend_character_limit: true,
            next_character_count_reset_unix: 1,
            voice_slots_used: 1,
            professional_voice_slots_used: 1,
            professional_voice_slots_used_in_workspace: 1,
            voice_limit: 1,
            max_voice_add_edits: 1,
            voice_add_edit_counter: 1,
            professional_voice_limit: 1,
            can_extend_voice_limit: true,
            can_use_instant_voice_cloning: true,
            can_use_professional_voice_cloning: true,
            currency: 'usd',
            current_overage: { amount: 'test-value', currency: 'usd' },
            status: 'trialing',
            billing_period: 'monthly_period',
            character_refresh_period: 'monthly_period',
            next_invoice: {
              amount_due_cents: 1,
              subtotal_cents: 1,
              tax_cents: 1,
              discount_percent_off: 1,
              discount_amount_off: 1,
              discounts: [{ discount_percent_off: 1, discount_amount_off: 1 }],
              next_payment_attempt_unix: 1,
              payment_intent_status: 'canceled',
              payment_intent_statusses: ['canceled'],
            },
            open_invoices: [
              {
                amount_due_cents: 1,
                subtotal_cents: 1,
                tax_cents: 1,
                discount_percent_off: 1,
                discount_amount_off: 1,
                discounts: [{ discount_percent_off: 1, discount_amount_off: 1 }],
                next_payment_attempt_unix: 1,
                payment_intent_status: 'canceled',
                payment_intent_statusses: ['canceled'],
              },
            ],
            has_open_invoices: true,
            cancels_immediately: true,
            pending_change: {
              next_tier: 'free',
              next_billing_period: 'monthly_period',
              timestamp_seconds: 1,
              kind: 'change',
            },
            has_used_starter_coupon_on_account: true,
            has_used_creator_coupon_on_account: true,
            is_eligible_for_starter_promo: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SubscriptionClient({ baseUrl } as BaseClientOptions);
    const result = await service.get();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      tier: 'test-value',
      characterCount: 1,
      characterLimit: 1,
      maxCharacterLimitExtension: 1,
      maxCreditLimitExtension: 1,
      canExtendCharacterLimit: true,
      allowedToExtendCharacterLimit: true,
      nextCharacterCountResetUnix: 1,
      voiceSlotsUsed: 1,
      professionalVoiceSlotsUsed: 1,
      professionalVoiceSlotsUsedInWorkspace: 1,
      voiceLimit: 1,
      maxVoiceAddEdits: 1,
      voiceAddEditCounter: 1,
      professionalVoiceLimit: 1,
      canExtendVoiceLimit: true,
      canUseInstantVoiceCloning: true,
      canUseProfessionalVoiceCloning: true,
      currency: 'usd',
      currentOverage: { amount: 'test-value', currency: 'usd' },
      status: 'trialing',
      billingPeriod: 'monthly_period',
      characterRefreshPeriod: 'monthly_period',
      nextInvoice: {
        amountDueCents: 1,
        subtotalCents: 1,
        taxCents: 1,
        discountPercentOff: 1,
        discountAmountOff: 1,
        discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
        nextPaymentAttemptUnix: 1,
        paymentIntentStatus: 'canceled',
        paymentIntentStatusses: ['canceled'],
      },
      openInvoices: [
        {
          amountDueCents: 1,
          subtotalCents: 1,
          taxCents: 1,
          discountPercentOff: 1,
          discountAmountOff: 1,
          discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
          nextPaymentAttemptUnix: 1,
          paymentIntentStatus: 'canceled',
          paymentIntentStatusses: ['canceled'],
        },
      ],
      hasOpenInvoices: true,
      cancelsImmediately: true,
      pendingChange: {
        nextTier: 'free',
        nextBillingPeriod: 'monthly_period',
        timestampSeconds: 1,
        kind: 'change',
      },
      hasUsedStarterCouponOnAccount: true,
      hasUsedCreatorCouponOnAccount: true,
      isEligibleForStarterPromo: true,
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

    const service = new SubscriptionClient({ baseUrl } as BaseClientOptions);

    await expect(service.get()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
