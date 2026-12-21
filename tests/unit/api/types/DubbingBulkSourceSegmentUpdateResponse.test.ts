import { describe, it, expect } from '@jest/globals';
import {
  dubbingBulkSourceSegmentUpdateResponse,
  dubbingBulkSourceSegmentUpdateResponseRequest,
  dubbingBulkSourceSegmentUpdateResponseResponse,
} from '../../../../src/api/types/DubbingBulkSourceSegmentUpdateResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingBulkSourceSegmentUpdateResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      segments: [
        {
          id: 'test-value',
          text: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          externalId: 'test-value',
        },
      ],
      revision: 1,
    } as never;
    const wire = dubbingBulkSourceSegmentUpdateResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingBulkSourceSegmentUpdateResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric revision', () => {
    const value = {
      segments: [
        {
          id: 'test-value',
          text: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          externalId: 'test-value',
        },
      ],
      revision: 'not-a-number',
    } as unknown;
    expect(() => dubbingBulkSourceSegmentUpdateResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
