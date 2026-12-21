import { describe, it, expect } from '@jest/globals';
import {
  getVoicesResponse,
  getVoicesResponseRequest,
  getVoicesResponseResponse,
} from '../../../../src/api/types/GetVoicesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetVoicesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      voices: [
        {
          voiceId: 'test-value',
          name: 'test-value',
          samples: [
            {
              sampleId: 'test-value',
              fileName: 'test-value',
              mimeType: 'test-value',
              sizeBytes: 1,
              hash: 'test-value',
              durationSecs: 1,
              removeBackgroundNoise: true,
              hasIsolatedAudio: true,
              hasIsolatedAudioPreview: true,
              trimStart: 1,
              trimEnd: 1,
            },
          ],
          category: 'generated',
          fineTuning: {
            isAllowedToFineTune: true,
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            manualVerificationRequested: true,
            language: 'test-value',
            progress: { key: 1 },
            message: { key: 'test-value' },
            datasetDurationSeconds: 1,
            sliceIds: ['test-value'],
            maxVerificationAttempts: 1,
            nextMaxVerificationAttemptsResetUnixMs: 1,
            finetuningState: {},
          },
          labels: { key: 'test-value' },
          description: 'test-value',
          previewUrl: 'test-value',
          availableForTiers: ['test-value'],
          settings: {
            stability: 0,
            useSpeakerBoost: true,
            similarityBoost: 0,
            style: 1,
            speed: 1,
            cloneStrength: 0,
          },
          sharing: {
            historyItemSampleId: 'test-value',
            dateUnix: 1,
            whitelistedEmails: ['test-value'],
            publicOwnerId: 'test-value',
            originalVoiceId: 'test-value',
            financialRewardsEnabled: true,
            freeUsersAllowed: true,
            liveModerationEnabled: true,
            rate: 1,
            fiatRate: 1,
            noticePeriod: 1,
            disableAtUnix: 1,
            voiceMixingAllowed: true,
            featured: true,
            readerAppEnabled: true,
            imageUrl: 'test-value',
            banReason: 'test-value',
            likedByCount: 1,
            clonedByCount: 1,
            name: 'test-value',
            description: 'test-value',
            labels: { key: 'test-value' },
            reviewMessage: 'test-value',
            enabledInLibrary: true,
            instagramUsername: 'test-value',
            twitterUsername: 'test-value',
            youtubeUsername: 'test-value',
            tiktokUsername: 'test-value',
          },
          highQualityBaseModelIds: ['test-value'],
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          collectionIds: ['test-value'],
          safetyControl: 'NONE',
          voiceVerification: {
            requiresVerification: true,
            isVerified: true,
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            language: 'test-value',
          },
          permissionOnResource: 'test-value',
          isOwner: true,
          isLegacy: true,
          isMixed: true,
          favoritedAtUnix: 1,
          createdAtUnix: 1,
          isBookmarked: true,
          recordingQuality: 'studio',
          labellingStatus: 'in_review',
          recordingQualityReason: 'test-value',
        },
      ],
    } as never;
    const wire = getVoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = getVoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
