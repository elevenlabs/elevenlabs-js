import { describe, it, expect } from '@jest/globals';
import {
  mcpToolApprovalResult,
  mcpToolApprovalResultRequest,
  mcpToolApprovalResultResponse,
} from '../../../../src/api/types/McpToolApprovalResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolApprovalResult', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'mcp_tool_approval_result',
      toolCallId: 'test-value',
      isApproved: true,
    } as never;
    const wire = mcpToolApprovalResultRequest.jsonOrThrow(value);
    const roundTripped = mcpToolApprovalResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { toolCallId: 'test-value', isApproved: true } as never;
    const wire = mcpToolApprovalResultRequest.jsonOrThrow(value);
    const roundTripped = mcpToolApprovalResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolCallId', () => {
    const value = { type: 'mcp_tool_approval_result', toolCallId: 42, isApproved: true } as unknown;
    expect(() => mcpToolApprovalResultRequest.jsonOrThrow(value)).toThrow();
  });
});
