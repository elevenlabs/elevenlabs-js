import { describe, it, expect } from '@jest/globals';
import {
  mcpToolAddApprovalRequestModel,
  mcpToolAddApprovalRequestModelRequest,
  mcpToolAddApprovalRequestModelResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/toolApprovals/types/McpToolAddApprovalRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolAddApprovalRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolName: 'test-value',
      toolDescription: 'test-value',
      inputSchema: { key: {} },
      approvalPolicy: 'auto_approved',
    } as never;
    const wire = mcpToolAddApprovalRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolAddApprovalRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inputSchema', () => {
    const value = {
      toolName: 'test-value',
      toolDescription: 'test-value',
      approvalPolicy: 'auto_approved',
    } as never;
    const wire = mcpToolAddApprovalRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolAddApprovalRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvalPolicy', () => {
    const value = {
      toolName: 'test-value',
      toolDescription: 'test-value',
      inputSchema: { key: {} },
    } as never;
    const wire = mcpToolAddApprovalRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolAddApprovalRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolName', () => {
    const value = {
      toolName: 42,
      toolDescription: 'test-value',
      inputSchema: { key: {} },
      approvalPolicy: 'auto_approved',
    } as unknown;
    expect(() => mcpToolAddApprovalRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
