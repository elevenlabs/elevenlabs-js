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
import { UserClient } from '../../../../../../src/api/resources/user/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('UserClient (wire)', () => {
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
            user_id: 'test-value',
            workspace_id: 'test-value',
            subscription: {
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
            },
            is_new_user: true,
            can_use_delayed_payment_methods: true,
            is_onboarding_completed: true,
            is_onboarding_checklist_completed: true,
            show_compliance_terms: true,
            first_name: 'test-value',
            email: 'test-value',
            picture: 'test-value',
            is_api_key_hashed: true,
            xi_api_key_preview: 'test-value',
            referral_link_code: 'test-value',
            partnerstack_partner_default_link: 'test-value',
            created_at: 1,
            seat_type: 'workspace_admin',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new UserClient({ baseUrl } as BaseClientOptions);
    const result = await service.get({ includePicture: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('include_picture')).toBe('true');
    expect(result).toEqual({
      userId: 'test-value',
      workspaceId: 'test-value',
      subscription: {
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
      },
      isNewUser: true,
      canUseDelayedPaymentMethods: true,
      isOnboardingCompleted: true,
      isOnboardingChecklistCompleted: true,
      showComplianceTerms: true,
      firstName: 'test-value',
      email: 'test-value',
      picture: 'test-value',
      isApiKeyHashed: true,
      xiApiKeyPreview: 'test-value',
      referralLinkCode: 'test-value',
      partnerstackPartnerDefaultLink: 'test-value',
      createdAt: 1,
      seatType: 'workspace_admin',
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

    const service = new UserClient({ baseUrl } as BaseClientOptions);

    await expect(service.get({ includePicture: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get({ includePicture: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
