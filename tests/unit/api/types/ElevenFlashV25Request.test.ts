import { describe, it, expect } from '@jest/globals';
import {
  elevenFlashV25Request,
  elevenFlashV25RequestRequest,
  elevenFlashV25RequestResponse,
} from '../../../../src/api/types/ElevenFlashV25Request';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ElevenFlashV25Request', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      languageCode: 'test-value',
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    } as never;
    const wire = elevenFlashV25RequestRequest.jsonOrThrow(value);
    const roundTripped = elevenFlashV25RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      languageCode: 'test-value',
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    } as never;
    const wire = elevenFlashV25RequestRequest.jsonOrThrow(value);
    const roundTripped = elevenFlashV25RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputFormat', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      languageCode: 'test-value',
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    } as never;
    const wire = elevenFlashV25RequestRequest.jsonOrThrow(value);
    const roundTripped = elevenFlashV25RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      languageCode: 'test-value',
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    } as never;
    const wire = elevenFlashV25RequestRequest.jsonOrThrow(value);
    const roundTripped = elevenFlashV25RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageCode', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    } as never;
    const wire = elevenFlashV25RequestRequest.jsonOrThrow(value);
    const roundTripped = elevenFlashV25RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSettings', () => {
    const value = {
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      languageCode: 'test-value',
    } as never;
    const wire = elevenFlashV25RequestRequest.jsonOrThrow(value);
    const roundTripped = elevenFlashV25RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      webhook: { type: 'all' },
      text: 42,
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      languageCode: 'test-value',
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    } as unknown;
    expect(() => elevenFlashV25RequestRequest.jsonOrThrow(value)).toThrow();
  });
});
