import { describe, it, expect } from '@jest/globals';
import {
  turnCommentResponseModel,
  turnCommentResponseModelRequest,
  turnCommentResponseModelResponse,
} from '../../../../src/api/types/TurnCommentResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TurnCommentResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      turnIndex: 1,
      comment: 'test-value',
      createdAtUnixSecs: 1,
      ownerUserId: 'test-value',
    } as never;
    const wire = turnCommentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = turnCommentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric turnIndex', () => {
    const value = {
      turnIndex: 'not-a-number',
      comment: 'test-value',
      createdAtUnixSecs: 1,
      ownerUserId: 'test-value',
    } as unknown;
    expect(() => turnCommentResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
