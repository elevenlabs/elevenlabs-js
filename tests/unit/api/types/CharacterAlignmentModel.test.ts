import { describe, it, expect } from '@jest/globals';
import {
  characterAlignmentModel,
  characterAlignmentModelRequest,
  characterAlignmentModelResponse,
} from '../../../../src/api/types/CharacterAlignmentModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CharacterAlignmentModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      characters: ['test-value'],
      characterStartTimesSeconds: [1],
      characterEndTimesSeconds: [1],
    } as never;
    const wire = characterAlignmentModelRequest.jsonOrThrow(value);
    const roundTripped = characterAlignmentModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
