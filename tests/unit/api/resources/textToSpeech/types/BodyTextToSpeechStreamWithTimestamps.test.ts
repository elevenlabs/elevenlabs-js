import { describe, it, expect } from '@jest/globals';
import {
  bodyTextToSpeechStreamWithTimestamps,
  bodyTextToSpeechStreamWithTimestampsRequest,
  bodyTextToSpeechStreamWithTimestampsResponse,
} from '../../../../../../src/api/resources/textToSpeech/types/BodyTextToSpeechStreamWithTimestamps';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyTextToSpeechStreamWithTimestamps', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      text: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageCode', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSettings', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousText', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextText', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousRequestIds', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextRequestIds', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usePvcAsIvc', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit applyTextNormalization', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit applyLanguageTextNormalization', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioEffects', () => {
    const value = {
      text: 'test-value',
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
    } as never;
    const wire = bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value);
    const roundTripped = bodyTextToSpeechStreamWithTimestampsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      text: 42,
      modelId: 'test-value',
      languageCode: 'test-value',
      voiceSettings: {
        stability: 0,
        useSpeakerBoost: true,
        similarityBoost: 0,
        style: 1,
        speed: 1,
        cloneStrength: 0,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      previousText: 'test-value',
      nextText: 'test-value',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      usePvcAsIvc: true,
      applyTextNormalization: 'auto',
      applyLanguageTextNormalization: true,
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as unknown;
    expect(() => bodyTextToSpeechStreamWithTimestampsRequest.jsonOrThrow(value)).toThrow();
  });
});
