import { describe, it, expect } from '@jest/globals';
import {
  ragDocumentIndexUsage,
  ragDocumentIndexUsageRequest,
  ragDocumentIndexUsageResponse,
} from '../../../../src/api/types/RagDocumentIndexUsage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RagDocumentIndexUsage', () => {
  it('round-trips fully populated', () => {
    const value = { usedBytes: 1 } as never;
    const wire = ragDocumentIndexUsageRequest.jsonOrThrow(value);
    const roundTripped = ragDocumentIndexUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric usedBytes', () => {
    const value = { usedBytes: 'not-a-number' } as unknown;
    expect(() => ragDocumentIndexUsageRequest.jsonOrThrow(value)).toThrow();
  });
});
