import { describe, it, expect } from '@jest/globals';
import {
  workspaceGroupByNameResponseModel,
  workspaceGroupByNameResponseModelRequest,
  workspaceGroupByNameResponseModelResponse,
} from '../../../../src/api/types/WorkspaceGroupByNameResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceGroupByNameResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { name: 'test-value', id: 'test-value', membersEmails: ['test-value'] } as never;
    const wire = workspaceGroupByNameResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceGroupByNameResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { name: 42, id: 'test-value', membersEmails: ['test-value'] } as unknown;
    expect(() => workspaceGroupByNameResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
