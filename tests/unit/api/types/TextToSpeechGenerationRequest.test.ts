import { describe, it, expect } from '@jest/globals';
import {
  textToSpeechGenerationRequest,
  textToSpeechGenerationRequestRequest,
  textToSpeechGenerationRequestResponse,
} from '../../../../src/api/types/TextToSpeechGenerationRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TextToSpeechGenerationRequest', () => {
  it('accepts branch: ElevenFlashV25Request', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      modelId: 'eleven_flash_v2_5',
      languageCode: 'test-value',
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    } as never;
    expect(() =>
      textToSpeechGenerationRequestResponse.parseOrThrow(
        textToSpeechGenerationRequestRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ElevenMultilingualV2Request', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      modelId: 'eleven_multilingual_v2',
      voiceSettings: {
        stability: 0,
        similarityBoost: 0,
        style: 0,
        useSpeakerBoost: true,
        speed: 0.7,
      },
    } as never;
    expect(() =>
      textToSpeechGenerationRequestResponse.parseOrThrow(
        textToSpeechGenerationRequestRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ElevenV3Request', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      modelId: 'eleven_v3',
      languageCode: 'test-value',
      voiceSettings: { stability: 0 },
    } as never;
    expect(() =>
      textToSpeechGenerationRequestResponse.parseOrThrow(
        textToSpeechGenerationRequestRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
