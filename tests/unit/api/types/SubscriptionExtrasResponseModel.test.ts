import { describe, it, expect } from '@jest/globals';
import {
  subscriptionExtrasResponseModel,
  subscriptionExtrasResponseModelRequest,
  subscriptionExtrasResponseModelResponse,
} from '../../../../src/api/types/SubscriptionExtrasResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubscriptionExtrasResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enterpriseMusicConcurrency', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit musicFinetunesTotalLimit', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit musicFinetunesMonthlyLimit', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit musicFinetunesConcurrencyLimit', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit convaiCharsPerMinute', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit convaiAsrCharsPerMinute', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit unusedCharactersRolledOverFromPreviousPeriod', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overusedCharactersRolledOverFromPreviousPeriod', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usage', () => {
    const value = {
      concurrency: 1,
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
    } as never;
    const wire = subscriptionExtrasResponseModelRequest.jsonOrThrow(value);
    const roundTripped = subscriptionExtrasResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric concurrency', () => {
    const value = {
      concurrency: 'not-a-number',
      convaiConcurrency: 1,
      enterpriseMusicConcurrency: 1,
      musicFinetunesTotalLimit: 1,
      musicFinetunesMonthlyLimit: 1,
      musicFinetunesConcurrencyLimit: 1,
      convaiCharsPerMinute: 1,
      convaiAsrCharsPerMinute: 1,
      forceLoggingDisabled: true,
      canRequestManualProVoiceVerification: true,
      canBypassVoiceCaptcha: true,
      moderation: {
        isInProbation: true,
        enterpriseCheckNogoVoice: true,
        enterpriseCheckBlockNogoVoice: true,
        neverLiveModerate: true,
        nogoVoiceSimilarVoiceUploadCount: 1,
        enterpriseBackgroundModerationEnabled: true,
        isIvcCaptchaRequired: true,
        safetyStatus: 'appeal_approved',
        warningStatus: 'warning',
        onWatchlist: true,
      },
      unusedCharactersRolledOverFromPreviousPeriod: 1,
      overusedCharactersRolledOverFromPreviousPeriod: 1,
      usage: {
        rolloverCreditsQuota: 1,
        subscriptionCycleCreditsQuota: 1,
        manuallyGiftedCreditsQuota: 1,
        paygCreditsQuota: 1,
        rolloverCreditsUsed: 1,
        subscriptionCycleCreditsUsed: 1,
        manuallyGiftedCreditsUsed: 1,
        paygCreditsUsed: 1,
        paidUsageBasedCreditsUsed: 1,
        actualReportedCredits: 1,
      },
    } as unknown;
    expect(() => subscriptionExtrasResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
