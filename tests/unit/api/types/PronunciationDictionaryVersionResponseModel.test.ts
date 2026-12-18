import { describe, it, expect } from '@jest/globals';
import {
  pronunciationDictionaryVersionResponseModel,
  pronunciationDictionaryVersionResponseModelRequest,
  pronunciationDictionaryVersionResponseModelResponse,
} from '../../../../src/api/types/PronunciationDictionaryVersionResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PronunciationDictionaryVersionResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      versionId: 'test-value',
      versionRulesNum: 1,
      pronunciationDictionaryId: 'test-value',
      dictionaryName: 'test-value',
      versionName: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      archivedTimeUnix: 1,
    } as never;
    const wire = pronunciationDictionaryVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = pronunciationDictionaryVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit archivedTimeUnix', () => {
    const value = {
      versionId: 'test-value',
      versionRulesNum: 1,
      pronunciationDictionaryId: 'test-value',
      dictionaryName: 'test-value',
      versionName: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
    } as never;
    const wire = pronunciationDictionaryVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = pronunciationDictionaryVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string versionId', () => {
    const value = {
      versionId: 42,
      versionRulesNum: 1,
      pronunciationDictionaryId: 'test-value',
      dictionaryName: 'test-value',
      versionName: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      archivedTimeUnix: 1,
    } as unknown;
    expect(() => pronunciationDictionaryVersionResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
