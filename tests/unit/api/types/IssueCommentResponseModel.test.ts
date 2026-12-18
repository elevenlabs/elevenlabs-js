import { describe, it, expect } from '@jest/globals';
import {
  issueCommentResponseModel,
  issueCommentResponseModelRequest,
  issueCommentResponseModelResponse,
} from '../../../../src/api/types/IssueCommentResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('IssueCommentResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      comment: 'test-value',
      createdAtUnixSecs: 1,
      ownerUserId: 'test-value',
    } as never;
    const wire = issueCommentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = issueCommentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string comment', () => {
    const value = { comment: 42, createdAtUnixSecs: 1, ownerUserId: 'test-value' } as unknown;
    expect(() => issueCommentResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
