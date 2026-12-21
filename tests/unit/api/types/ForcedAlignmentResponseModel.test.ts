import { describe, it, expect } from '@jest/globals';
import {
  forcedAlignmentResponseModel,
  forcedAlignmentResponseModelRequest,
  forcedAlignmentResponseModelResponse,
} from '../../../../src/api/types/ForcedAlignmentResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ForcedAlignmentResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      characters: [{ text: 'test-value', start: 1, end: 1 }],
      words: [{ text: 'test-value', start: 1, end: 1, loss: 1 }],
      loss: 1,
    } as never;
    const wire = forcedAlignmentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = forcedAlignmentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric loss', () => {
    const value = {
      characters: [{ text: 'test-value', start: 1, end: 1 }],
      words: [{ text: 'test-value', start: 1, end: 1, loss: 1 }],
      loss: 'not-a-number',
    } as unknown;
    expect(() => forcedAlignmentResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
