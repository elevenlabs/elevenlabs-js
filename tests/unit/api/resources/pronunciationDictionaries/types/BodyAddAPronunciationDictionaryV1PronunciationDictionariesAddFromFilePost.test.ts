import { describe, it, expect } from '@jest/globals';
import {
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse,
} from '../../../../../../src/api/resources/pronunciationDictionaries/types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      file: new ArrayBuffer(0),
      description: 'test-value',
      workspaceAccess: 'admin',
    } as never;
    const wire =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      workspaceAccess: 'admin',
    } as never;
    const wire =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      file: new ArrayBuffer(0),
      workspaceAccess: 'admin',
    } as never;
    const wire =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workspaceAccess', () => {
    const value = {
      name: 'test-value',
      file: new ArrayBuffer(0),
      description: 'test-value',
    } as never;
    const wire =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      file: new ArrayBuffer(0),
      description: 'test-value',
      workspaceAccess: 'admin',
    } as unknown;
    expect(() =>
      bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
