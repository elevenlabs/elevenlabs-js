import { describe, it, expect } from '@jest/globals';
import {
  updateMemberUsageLimitRequestModel,
  updateMemberUsageLimitRequestModelRequest,
  updateMemberUsageLimitRequestModelResponse,
} from '../../../../../../../../src/api/resources/workspace/resources/members/types/UpdateMemberUsageLimitRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateMemberUsageLimitRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = { usageLimit: 0 } as never;
    const wire = updateMemberUsageLimitRequestModelRequest.jsonOrThrow(value);
    const roundTripped = updateMemberUsageLimitRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
