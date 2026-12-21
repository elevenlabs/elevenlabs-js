import { describe, it, expect } from '@jest/globals';
import {
  mcpToolCallClientEventMcpToolCall,
  mcpToolCallClientEventMcpToolCallRequest,
  mcpToolCallClientEventMcpToolCallResponse,
} from '../../../../src/api/types/McpToolCallClientEventMcpToolCall';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolCallClientEventMcpToolCall', () => {
  it('accepts branch: McpToolCallClientEventLoadingData', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'loading',
    } as never;
    expect(() =>
      mcpToolCallClientEventMcpToolCallResponse.parseOrThrow(
        mcpToolCallClientEventMcpToolCallRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: McpToolCallClientEventAwaitingApprovalData', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      approvalTimeoutSecs: 1,
      state: 'awaiting_approval',
    } as never;
    expect(() =>
      mcpToolCallClientEventMcpToolCallResponse.parseOrThrow(
        mcpToolCallClientEventMcpToolCallRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: McpToolCallClientEventSuccessData', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      result: [{ key: {} }],
      state: 'success',
    } as never;
    expect(() =>
      mcpToolCallClientEventMcpToolCallResponse.parseOrThrow(
        mcpToolCallClientEventMcpToolCallRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: McpToolCallClientEventFailureData', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      errorMessage: 'test-value',
      state: 'failure',
    } as never;
    expect(() =>
      mcpToolCallClientEventMcpToolCallResponse.parseOrThrow(
        mcpToolCallClientEventMcpToolCallRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
