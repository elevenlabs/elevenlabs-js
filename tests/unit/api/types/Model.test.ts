import { describe, it, expect } from '@jest/globals';
import { model, modelRequest, modelResponse } from '../../../../src/api/types/Model';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Model', () => {
  it('round-trips fully populated', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      modelId: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit canBeFinetuned', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit canDoTextToSpeech', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit canDoVoiceConversion', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit canUseStyle', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit canUseSpeakerBoost', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit servesProVoices', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tokenCostFactor', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requiresAlphaAccess', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxCharactersRequestFreeUser', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxCharactersRequestSubscribedUser', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maximumTextLengthPerRequest', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languages', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelRates', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      concurrencyGroup: 'test-value',
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit concurrencyGroup', () => {
    const value = {
      modelId: 'test-value',
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
    } as never;
    const wire = modelRequest.jsonOrThrow(value);
    const roundTripped = modelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string modelId', () => {
    const value = {
      modelId: 42,
      name: 'test-value',
      canBeFinetuned: true,
      canDoTextToSpeech: true,
      canDoVoiceConversion: true,
      canUseStyle: true,
      canUseSpeakerBoost: true,
      servesProVoices: true,
      tokenCostFactor: 1,
      description: 'test-value',
      requiresAlphaAccess: true,
      maxCharactersRequestFreeUser: 1,
      maxCharactersRequestSubscribedUser: 1,
      maximumTextLengthPerRequest: 1,
      languages: [{ languageId: 'test-value', name: 'test-value' }],
      modelRates: { characterCostMultiplier: 1, costDiscountMultiplier: 1 },
      concurrencyGroup: 'test-value',
    } as unknown;
    expect(() => modelRequest.jsonOrThrow(value)).toThrow();
  });
});
