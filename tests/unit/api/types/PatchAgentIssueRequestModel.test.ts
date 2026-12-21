import { describe, it, expect } from '@jest/globals';
import {
  patchAgentIssueRequestModel,
  patchAgentIssueRequestModelRequest,
  patchAgentIssueRequestModelResponse,
} from '../../../../src/api/types/PatchAgentIssueRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PatchAgentIssueRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      qaComment: 'test-value',
      status: 'open',
      assigneeUserId: 'test-value',
      priority: 'low',
      labels: ['test-value'],
    } as never;
    const wire = patchAgentIssueRequestModelRequest.jsonOrThrow(value);
    const roundTripped = patchAgentIssueRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      qaComment: 'test-value',
      status: 'open',
      assigneeUserId: 'test-value',
      priority: 'low',
      labels: ['test-value'],
    } as never;
    const wire = patchAgentIssueRequestModelRequest.jsonOrThrow(value);
    const roundTripped = patchAgentIssueRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit qaComment', () => {
    const value = {
      title: 'test-value',
      status: 'open',
      assigneeUserId: 'test-value',
      priority: 'low',
      labels: ['test-value'],
    } as never;
    const wire = patchAgentIssueRequestModelRequest.jsonOrThrow(value);
    const roundTripped = patchAgentIssueRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      title: 'test-value',
      qaComment: 'test-value',
      assigneeUserId: 'test-value',
      priority: 'low',
      labels: ['test-value'],
    } as never;
    const wire = patchAgentIssueRequestModelRequest.jsonOrThrow(value);
    const roundTripped = patchAgentIssueRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assigneeUserId', () => {
    const value = {
      title: 'test-value',
      qaComment: 'test-value',
      status: 'open',
      priority: 'low',
      labels: ['test-value'],
    } as never;
    const wire = patchAgentIssueRequestModelRequest.jsonOrThrow(value);
    const roundTripped = patchAgentIssueRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = {
      title: 'test-value',
      qaComment: 'test-value',
      status: 'open',
      assigneeUserId: 'test-value',
      labels: ['test-value'],
    } as never;
    const wire = patchAgentIssueRequestModelRequest.jsonOrThrow(value);
    const roundTripped = patchAgentIssueRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit labels', () => {
    const value = {
      title: 'test-value',
      qaComment: 'test-value',
      status: 'open',
      assigneeUserId: 'test-value',
      priority: 'low',
    } as never;
    const wire = patchAgentIssueRequestModelRequest.jsonOrThrow(value);
    const roundTripped = patchAgentIssueRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
