import { describe, it, expect } from '@jest/globals';
import {
  agentToolResponseFullPayloadAgentToolResponseFullPayload,
  agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest,
  agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse,
} from '../../../../src/api/types/AgentToolResponseFullPayloadAgentToolResponseFullPayload';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentToolResponseFullPayloadAgentToolResponseFullPayload', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolName: 'test-value',
      toolCallId: 'test-value',
      toolType: 'test-value',
      isError: true,
      isBlocked: true,
      eventId: 1,
      isCalled: true,
      fullToolResult: 'test-value',
      truncated: true,
      status: 'success',
    } as never;
    const wire = agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest.jsonOrThrow(value);
    const roundTripped =
      agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isBlocked', () => {
    const value = {
      toolName: 'test-value',
      toolCallId: 'test-value',
      toolType: 'test-value',
      isError: true,
      eventId: 1,
      isCalled: true,
      fullToolResult: 'test-value',
      truncated: true,
      status: 'success',
    } as never;
    const wire = agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest.jsonOrThrow(value);
    const roundTripped =
      agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit truncated', () => {
    const value = {
      toolName: 'test-value',
      toolCallId: 'test-value',
      toolType: 'test-value',
      isError: true,
      isBlocked: true,
      eventId: 1,
      isCalled: true,
      fullToolResult: 'test-value',
      status: 'success',
    } as never;
    const wire = agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest.jsonOrThrow(value);
    const roundTripped =
      agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      toolName: 'test-value',
      toolCallId: 'test-value',
      toolType: 'test-value',
      isError: true,
      isBlocked: true,
      eventId: 1,
      isCalled: true,
      fullToolResult: 'test-value',
      truncated: true,
    } as never;
    const wire = agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest.jsonOrThrow(value);
    const roundTripped =
      agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolName', () => {
    const value = {
      toolName: 42,
      toolCallId: 'test-value',
      toolType: 'test-value',
      isError: true,
      isBlocked: true,
      eventId: 1,
      isCalled: true,
      fullToolResult: 'test-value',
      truncated: true,
      status: 'success',
    } as unknown;
    expect(() =>
      agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
