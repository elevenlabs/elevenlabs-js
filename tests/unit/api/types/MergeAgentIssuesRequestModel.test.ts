import { describe, it, expect } from '@jest/globals';
import {
  mergeAgentIssuesRequestModel,
  mergeAgentIssuesRequestModelRequest,
  mergeAgentIssuesRequestModelResponse,
} from '../../../../src/api/types/MergeAgentIssuesRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MergeAgentIssuesRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = { sourceIssueIds: ['test-value'], sourceTicketIds: ['test-value'] } as never;
    const wire = mergeAgentIssuesRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mergeAgentIssuesRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceTicketIds', () => {
    const value = { sourceIssueIds: ['test-value'] } as never;
    const wire = mergeAgentIssuesRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mergeAgentIssuesRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
