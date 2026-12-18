import { describe, it, expect } from '@jest/globals';
import {
  agentToolResponseFullPayload,
  agentToolResponseFullPayloadRequest,
  agentToolResponseFullPayloadResponse,
} from '../../../../src/api/types/AgentToolResponseFullPayload';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentToolResponseFullPayload', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentToolResponseFullPayload: {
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
      },
      type: 'agent_tool_response_full_payload',
    } as never;
    const wire = agentToolResponseFullPayloadRequest.jsonOrThrow(value);
    const roundTripped = agentToolResponseFullPayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      agentToolResponseFullPayload: {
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
      },
    } as never;
    const wire = agentToolResponseFullPayloadRequest.jsonOrThrow(value);
    const roundTripped = agentToolResponseFullPayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
