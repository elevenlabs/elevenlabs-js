import { describe, it, expect } from '@jest/globals';
import {
  workspaceMemberResponseModel,
  workspaceMemberResponseModelRequest,
  workspaceMemberResponseModelResponse,
} from '../../../../src/api/types/WorkspaceMemberResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceMemberResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      userId: 'test-value',
      email: 'test-value',
      firstName: 'test-value',
      seatType: 'workspace_admin',
      isOwner: true,
      isLocked: true,
    } as never;
    const wire = workspaceMemberResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceMemberResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string userId', () => {
    const value = {
      userId: 42,
      email: 'test-value',
      firstName: 'test-value',
      seatType: 'workspace_admin',
      isOwner: true,
      isLocked: true,
    } as unknown;
    expect(() => workspaceMemberResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
