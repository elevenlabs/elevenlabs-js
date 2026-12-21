import { describe, it, expect } from '@jest/globals';
import {
  addPronunciationDictionaryResponseModel,
  addPronunciationDictionaryResponseModelRequest,
  addPronunciationDictionaryResponseModelResponse,
} from '../../../../src/api/types/AddPronunciationDictionaryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AddPronunciationDictionaryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      versionId: 'test-value',
      versionRulesNum: 1,
      description: 'test-value',
      permissionOnResource: 'admin',
    } as never;
    const wire = addPronunciationDictionaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = addPronunciationDictionaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      versionId: 'test-value',
      versionRulesNum: 1,
      permissionOnResource: 'admin',
    } as never;
    const wire = addPronunciationDictionaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = addPronunciationDictionaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      versionId: 'test-value',
      versionRulesNum: 1,
      description: 'test-value',
      permissionOnResource: 'admin',
    } as unknown;
    expect(() => addPronunciationDictionaryResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
