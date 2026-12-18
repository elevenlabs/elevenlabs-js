import { describe, it, expect } from '@jest/globals';
import {
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost,
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest,
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse,
} from '../../../../../../src/api/resources/textToDialogue/types/BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageCode', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit settings', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousText', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit futureText', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit applyTextNormalization', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usePvcAsIvc', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousRequestIds', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      nextRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextRequestIds', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      audioEffects: {
        filterPresetId: 'test-value',
        distance: 0,
        environmentId: 'test-value',
        backgroundNoiseId: 'test-value',
        sendLevel: 0,
        pan: -1,
      },
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioEffects', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value' }],
      modelId: 'test-value',
      languageCode: 'test-value',
      settings: { stability: 0, similarity: 0, cloneStrength: 0 },
      previousText: 'test-value',
      futureText: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      seed: 1,
      applyTextNormalization: 'auto',
      usePvcAsIvc: true,
      previousRequestIds: ['test-value'],
      nextRequestIds: ['test-value'],
    } as never;
    const wire =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
