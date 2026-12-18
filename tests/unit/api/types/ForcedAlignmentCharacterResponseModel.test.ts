import { describe, it, expect } from '@jest/globals';
import {
  forcedAlignmentCharacterResponseModel,
  forcedAlignmentCharacterResponseModelRequest,
  forcedAlignmentCharacterResponseModelResponse,
} from '../../../../src/api/types/ForcedAlignmentCharacterResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ForcedAlignmentCharacterResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { text: 'test-value', start: 1, end: 1 } as never;
    const wire = forcedAlignmentCharacterResponseModelRequest.jsonOrThrow(value);
    const roundTripped = forcedAlignmentCharacterResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { text: 42, start: 1, end: 1 } as unknown;
    expect(() => forcedAlignmentCharacterResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
