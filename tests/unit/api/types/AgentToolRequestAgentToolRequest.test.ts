import { describe, it, expect } from '@jest/globals';
import {
  agentToolRequestAgentToolRequest,
  agentToolRequestAgentToolRequestRequest,
  agentToolRequestAgentToolRequestResponse,
} from '../../../../src/api/types/AgentToolRequestAgentToolRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentToolRequestAgentToolRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolName: 'test-value',
      toolCallId: 'test-value',
      toolType: 'test-value',
      eventId: 1,
      expectsResponse: true,
      disableInterruptions: true,
      responseTimeoutSecs: 1,
      executionMode: 'test-value',
    } as never;
    const wire = agentToolRequestAgentToolRequestRequest.jsonOrThrow(value);
    const roundTripped = agentToolRequestAgentToolRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolName', () => {
    const value = {
      toolName: 42,
      toolCallId: 'test-value',
      toolType: 'test-value',
      eventId: 1,
      expectsResponse: true,
      disableInterruptions: true,
      responseTimeoutSecs: 1,
      executionMode: 'test-value',
    } as unknown;
    expect(() => agentToolRequestAgentToolRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
