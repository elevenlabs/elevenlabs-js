import { describe, it, expect } from '@jest/globals';
import {
  sampleConfigDbModel,
  sampleConfigDbModelRequest,
  sampleConfigDbModelResponse,
} from '../../../../src/api/types/SampleConfigDbModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SampleConfigDbModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      isSample: true,
      parentId: 'test-value',
      parentType: 'read',
      chapterIds: ['test-value'],
    } as never;
    const wire = sampleConfigDbModelRequest.jsonOrThrow(value);
    const roundTripped = sampleConfigDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isSample', () => {
    const value = {
      parentId: 'test-value',
      parentType: 'read',
      chapterIds: ['test-value'],
    } as never;
    const wire = sampleConfigDbModelRequest.jsonOrThrow(value);
    const roundTripped = sampleConfigDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentId', () => {
    const value = { isSample: true, parentType: 'read', chapterIds: ['test-value'] } as never;
    const wire = sampleConfigDbModelRequest.jsonOrThrow(value);
    const roundTripped = sampleConfigDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentType', () => {
    const value = { isSample: true, parentId: 'test-value', chapterIds: ['test-value'] } as never;
    const wire = sampleConfigDbModelRequest.jsonOrThrow(value);
    const roundTripped = sampleConfigDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chapterIds', () => {
    const value = { isSample: true, parentId: 'test-value', parentType: 'read' } as never;
    const wire = sampleConfigDbModelRequest.jsonOrThrow(value);
    const roundTripped = sampleConfigDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
