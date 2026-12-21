import { describe, it, expect } from '@jest/globals';
import {
  agentMetadata,
  agentMetadataRequest,
  agentMetadataResponse,
} from '../../../../src/api/types/AgentMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentMetadata', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      workflowNodeId: 'test-value',
      versionId: 'test-value',
    } as never;
    const wire = agentMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      agentId: 'test-value',
      workflowNodeId: 'test-value',
      versionId: 'test-value',
    } as never;
    const wire = agentMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflowNodeId', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      versionId: 'test-value',
    } as never;
    const wire = agentMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versionId', () => {
    const value = {
      agentId: 'test-value',
      branchId: 'test-value',
      workflowNodeId: 'test-value',
    } as never;
    const wire = agentMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      branchId: 'test-value',
      workflowNodeId: 'test-value',
      versionId: 'test-value',
    } as unknown;
    expect(() => agentMetadataRequest.jsonOrThrow(value)).toThrow();
  });
});
