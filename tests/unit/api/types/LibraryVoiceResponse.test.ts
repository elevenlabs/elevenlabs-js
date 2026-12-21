import { describe, it, expect } from '@jest/globals';
import {
  libraryVoiceResponse,
  libraryVoiceResponseRequest,
  libraryVoiceResponseResponse,
} from '../../../../src/api/types/LibraryVoiceResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LibraryVoiceResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit locale', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previewUrl', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rate', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fiatRate', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verifiedLanguages', () => {
    const value = {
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
      noticePeriod: 1,
      instagramUsername: 'test-value',
      twitterUsername: 'test-value',
      youtubeUsername: 'test-value',
      tiktokUsername: 'test-value',
      imageUrl: 'test-value',
      isAddedByUser: true,
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noticePeriod', () => {
    const value = {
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
      instagramUsername: 'test-value',
      twitterUsername: 'test-value',
      youtubeUsername: 'test-value',
      tiktokUsername: 'test-value',
      imageUrl: 'test-value',
      isAddedByUser: true,
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit instagramUsername', () => {
    const value = {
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
      twitterUsername: 'test-value',
      youtubeUsername: 'test-value',
      tiktokUsername: 'test-value',
      imageUrl: 'test-value',
      isAddedByUser: true,
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit twitterUsername', () => {
    const value = {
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
      youtubeUsername: 'test-value',
      tiktokUsername: 'test-value',
      imageUrl: 'test-value',
      isAddedByUser: true,
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit youtubeUsername', () => {
    const value = {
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
      tiktokUsername: 'test-value',
      imageUrl: 'test-value',
      isAddedByUser: true,
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tiktokUsername', () => {
    const value = {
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
      imageUrl: 'test-value',
      isAddedByUser: true,
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit imageUrl', () => {
    const value = {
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
      isAddedByUser: true,
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isAddedByUser', () => {
    const value = {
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
      isBookmarked: true,
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isBookmarked', () => {
    const value = {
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
      addBlockedReason: 'custom_rates_disabled_by_workspace',
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit addBlockedReason', () => {
    const value = {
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
    } as never;
    const wire = libraryVoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = libraryVoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string publicOwnerId', () => {
    const value = {
      publicOwnerId: 42,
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
    } as unknown;
    expect(() => libraryVoiceResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
