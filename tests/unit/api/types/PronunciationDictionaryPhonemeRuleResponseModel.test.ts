import { describe, it, expect } from '@jest/globals';
import {
  pronunciationDictionaryPhonemeRuleResponseModel,
  pronunciationDictionaryPhonemeRuleResponseModelRequest,
  pronunciationDictionaryPhonemeRuleResponseModelResponse,
} from '../../../../src/api/types/PronunciationDictionaryPhonemeRuleResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PronunciationDictionaryPhonemeRuleResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      stringToReplace: 'test-value',
      caseSensitive: true,
      wordBoundaries: true,
      phoneme: 'test-value',
      alphabet: 'test-value',
    } as never;
    const wire = pronunciationDictionaryPhonemeRuleResponseModelRequest.jsonOrThrow(value);
    const roundTripped = pronunciationDictionaryPhonemeRuleResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit caseSensitive', () => {
    const value = {
      stringToReplace: 'test-value',
      wordBoundaries: true,
      phoneme: 'test-value',
      alphabet: 'test-value',
    } as never;
    const wire = pronunciationDictionaryPhonemeRuleResponseModelRequest.jsonOrThrow(value);
    const roundTripped = pronunciationDictionaryPhonemeRuleResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit wordBoundaries', () => {
    const value = {
      stringToReplace: 'test-value',
      caseSensitive: true,
      phoneme: 'test-value',
      alphabet: 'test-value',
    } as never;
    const wire = pronunciationDictionaryPhonemeRuleResponseModelRequest.jsonOrThrow(value);
    const roundTripped = pronunciationDictionaryPhonemeRuleResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string stringToReplace', () => {
    const value = {
      stringToReplace: 42,
      caseSensitive: true,
      wordBoundaries: true,
      phoneme: 'test-value',
      alphabet: 'test-value',
    } as unknown;
    expect(() =>
      pronunciationDictionaryPhonemeRuleResponseModelRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
