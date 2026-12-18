import { describe, it, expect } from '@jest/globals';
import {
  getDocumentChunkingOverrideResponseModel,
  getDocumentChunkingOverrideResponseModelRequest,
  getDocumentChunkingOverrideResponseModelResponse,
} from '../../../../src/api/types/GetDocumentChunkingOverrideResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetDocumentChunkingOverrideResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      effectiveChunkingOverride: {
        maxChunkSize: 1,
        overlapPercentage: 1,
        customSeparators: ['test-value'],
      },
      inheritedChunkingOverride: {
        maxChunkSize: 1,
        overlapPercentage: 1,
        customSeparators: ['test-value'],
      },
    } as never;
    const wire = getDocumentChunkingOverrideResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getDocumentChunkingOverrideResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      effectiveChunkingOverride: {
        maxChunkSize: 1,
        overlapPercentage: 1,
        customSeparators: ['test-value'],
      },
      inheritedChunkingOverride: {
        maxChunkSize: 1,
        overlapPercentage: 1,
        customSeparators: ['test-value'],
      },
    } as unknown;
    expect(() => getDocumentChunkingOverrideResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
