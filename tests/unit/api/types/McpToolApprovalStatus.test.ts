import { describe, it, expect } from '@jest/globals';
import {
  mcpToolApprovalStatus,
  mcpToolApprovalStatusRequest,
  mcpToolApprovalStatusResponse,
} from '../../../../src/api/types/McpToolApprovalStatus';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolApprovalStatus', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolId: 'test-value',
      state: 'up_to_date',
      approvalPolicy: 'auto_approved',
      approvedDefinition: { description: 'test-value', inputSchema: { key: {} } },
    } as never;
    const wire = mcpToolApprovalStatusRequest.jsonOrThrow(value);
    const roundTripped = mcpToolApprovalStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvalPolicy', () => {
    const value = {
      toolId: 'test-value',
      state: 'up_to_date',
      approvedDefinition: { description: 'test-value', inputSchema: { key: {} } },
    } as never;
    const wire = mcpToolApprovalStatusRequest.jsonOrThrow(value);
    const roundTripped = mcpToolApprovalStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvedDefinition', () => {
    const value = {
      toolId: 'test-value',
      state: 'up_to_date',
      approvalPolicy: 'auto_approved',
    } as never;
    const wire = mcpToolApprovalStatusRequest.jsonOrThrow(value);
    const roundTripped = mcpToolApprovalStatusResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolId', () => {
    const value = {
      toolId: 42,
      state: 'up_to_date',
      approvalPolicy: 'auto_approved',
      approvedDefinition: { description: 'test-value', inputSchema: { key: {} } },
    } as unknown;
    expect(() => mcpToolApprovalStatusRequest.jsonOrThrow(value)).toThrow();
  });
});
