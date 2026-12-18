import { describe, it, expect } from '@jest/globals';
import {
  subscriptionResponse,
  subscriptionResponseRequest,
  subscriptionResponseResponse,
} from '../../../../src/api/types/SubscriptionResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubscriptionResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = subscriptionResponseRequest.jsonOrThrow(value);
    const roundTripped = subscriptionResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCharacterCountResetUnix', () => {
    const value = {
      tier: 'test-value',
      characterCount: 1,
      characterLimit: 1,
      maxCharacterLimitExtension: 1,
      maxCreditLimitExtension: 1,
      canExtendCharacterLimit: true,
      allowedToExtendCharacterLimit: true,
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
    } as never;
    const wire = subscriptionResponseRequest.jsonOrThrow(value);
    const roundTripped = subscriptionResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxVoiceAddEdits', () => {
    const value = {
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
    } as never;
    const wire = subscriptionResponseRequest.jsonOrThrow(value);
    const roundTripped = subscriptionResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit currency', () => {
    const value = {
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
      currentOverage: { amount: 'test-value', currency: 'usd' },
      status: 'trialing',
      billingPeriod: 'monthly_period',
      characterRefreshPeriod: 'monthly_period',
    } as never;
    const wire = subscriptionResponseRequest.jsonOrThrow(value);
    const roundTripped = subscriptionResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit billingPeriod', () => {
    const value = {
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
      characterRefreshPeriod: 'monthly_period',
    } as never;
    const wire = subscriptionResponseRequest.jsonOrThrow(value);
    const roundTripped = subscriptionResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit characterRefreshPeriod', () => {
    const value = {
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
    } as never;
    const wire = subscriptionResponseRequest.jsonOrThrow(value);
    const roundTripped = subscriptionResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string tier', () => {
    const value = {
      tier: 42,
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
    } as unknown;
    expect(() => subscriptionResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
