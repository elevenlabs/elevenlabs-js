import { describe, it, expect } from '@jest/globals';
import {
  getLibraryVoicesResponse,
  getLibraryVoicesResponseRequest,
  getLibraryVoicesResponseResponse,
} from '../../../../src/api/types/GetLibraryVoicesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetLibraryVoicesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      voices: [
        {
          publicOwnerId: 'test-value',
          voiceId: 'test-value',
          dateUnix: 1,
          name: 'test-value',
          accent: 'test-value',
          gender: 'test-value',
          age: 'test-value',
          descriptive: 'test-value',
          useCase: 'test-value',
          category: 'generated',
          language: 'test-value',
          locale: 'test-value',
          description: 'test-value',
          previewUrl: 'test-value',
          usageCharacterCount1Y: 1,
          usageCharacterCount7D: 1,
          playApiUsageCharacterCount1Y: 1,
          clonedByCount: 1,
          rate: 1,
          fiatRate: 1,
          freeUsersAllowed: true,
          liveModerationEnabled: true,
          featured: true,
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          noticePeriod: 1,
          instagramUsername: 'test-value',
          twitterUsername: 'test-value',
          youtubeUsername: 'test-value',
          tiktokUsername: 'test-value',
          imageUrl: 'test-value',
          isAddedByUser: true,
          isBookmarked: true,
          addBlockedReason: 'custom_rates_disabled_by_workspace',
        },
      ],
      hasMore: true,
      totalCount: 1,
      lastSortId: 'test-value',
    } as never;
    const wire = getLibraryVoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = getLibraryVoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalCount', () => {
    const value = {
      voices: [
        {
          publicOwnerId: 'test-value',
          voiceId: 'test-value',
          dateUnix: 1,
          name: 'test-value',
          accent: 'test-value',
          gender: 'test-value',
          age: 'test-value',
          descriptive: 'test-value',
          useCase: 'test-value',
          category: 'generated',
          language: 'test-value',
          locale: 'test-value',
          description: 'test-value',
          previewUrl: 'test-value',
          usageCharacterCount1Y: 1,
          usageCharacterCount7D: 1,
          playApiUsageCharacterCount1Y: 1,
          clonedByCount: 1,
          rate: 1,
          fiatRate: 1,
          freeUsersAllowed: true,
          liveModerationEnabled: true,
          featured: true,
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          noticePeriod: 1,
          instagramUsername: 'test-value',
          twitterUsername: 'test-value',
          youtubeUsername: 'test-value',
          tiktokUsername: 'test-value',
          imageUrl: 'test-value',
          isAddedByUser: true,
          isBookmarked: true,
          addBlockedReason: 'custom_rates_disabled_by_workspace',
        },
      ],
      hasMore: true,
      lastSortId: 'test-value',
    } as never;
    const wire = getLibraryVoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = getLibraryVoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastSortId', () => {
    const value = {
      voices: [
        {
          publicOwnerId: 'test-value',
          voiceId: 'test-value',
          dateUnix: 1,
          name: 'test-value',
          accent: 'test-value',
          gender: 'test-value',
          age: 'test-value',
          descriptive: 'test-value',
          useCase: 'test-value',
          category: 'generated',
          language: 'test-value',
          locale: 'test-value',
          description: 'test-value',
          previewUrl: 'test-value',
          usageCharacterCount1Y: 1,
          usageCharacterCount7D: 1,
          playApiUsageCharacterCount1Y: 1,
          clonedByCount: 1,
          rate: 1,
          fiatRate: 1,
          freeUsersAllowed: true,
          liveModerationEnabled: true,
          featured: true,
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          noticePeriod: 1,
          instagramUsername: 'test-value',
          twitterUsername: 'test-value',
          youtubeUsername: 'test-value',
          tiktokUsername: 'test-value',
          imageUrl: 'test-value',
          isAddedByUser: true,
          isBookmarked: true,
          addBlockedReason: 'custom_rates_disabled_by_workspace',
        },
      ],
      hasMore: true,
      totalCount: 1,
    } as never;
    const wire = getLibraryVoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = getLibraryVoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
