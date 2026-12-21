import { describe, it, expect } from '@jest/globals';
import {
  getPronunciationDictionaryMetadataResponse,
  getPronunciationDictionaryMetadataResponseRequest,
  getPronunciationDictionaryMetadataResponseResponse,
} from '../../../../src/api/types/GetPronunciationDictionaryMetadataResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPronunciationDictionaryMetadataResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      latestVersionId: 'test-value',
      latestVersionRulesNum: 1,
      name: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      archivedTimeUnix: 1,
      description: 'test-value',
    } as never;
    const wire = getPronunciationDictionaryMetadataResponseRequest.jsonOrThrow(value);
    const roundTripped = getPronunciationDictionaryMetadataResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit archivedTimeUnix', () => {
    const value = {
      id: 'test-value',
      latestVersionId: 'test-value',
      latestVersionRulesNum: 1,
      name: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      description: 'test-value',
    } as never;
    const wire = getPronunciationDictionaryMetadataResponseRequest.jsonOrThrow(value);
    const roundTripped = getPronunciationDictionaryMetadataResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      id: 'test-value',
      latestVersionId: 'test-value',
      latestVersionRulesNum: 1,
      name: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      archivedTimeUnix: 1,
    } as never;
    const wire = getPronunciationDictionaryMetadataResponseRequest.jsonOrThrow(value);
    const roundTripped = getPronunciationDictionaryMetadataResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      latestVersionId: 'test-value',
      latestVersionRulesNum: 1,
      name: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      archivedTimeUnix: 1,
      description: 'test-value',
    } as unknown;
    expect(() => getPronunciationDictionaryMetadataResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
