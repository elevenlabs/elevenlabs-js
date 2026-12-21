import { describe, it, expect } from '@jest/globals';
import {
  mcpToolCallMcpToolCall,
  mcpToolCallMcpToolCallRequest,
  mcpToolCallMcpToolCallResponse,
} from '../../../../src/api/types/McpToolCallMcpToolCall';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolCallMcpToolCall', () => {
  it('accepts branch: Loading', () => {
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
      mcpToolCallMcpToolCallResponse.parseOrThrow(mcpToolCallMcpToolCallRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AwaitingApproval', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'awaiting_approval',
      approvalTimeoutSecs: 1,
    } as never;
    expect(() =>
      mcpToolCallMcpToolCallResponse.parseOrThrow(mcpToolCallMcpToolCallRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Success', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'success',
      result: [{ key: {} }],
    } as never;
    expect(() =>
      mcpToolCallMcpToolCallResponse.parseOrThrow(mcpToolCallMcpToolCallRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Failure', () => {
    const value = {
      serviceId: 'test-value',
      toolCallId: 'test-value',
      toolName: 'test-value',
      toolDescription: 'test-value',
      parameters: { key: {} },
      timestamp: 'test-value',
      state: 'failure',
      errorMessage: 'test-value',
    } as never;
    expect(() =>
      mcpToolCallMcpToolCallResponse.parseOrThrow(mcpToolCallMcpToolCallRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
