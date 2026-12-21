import { describe, it, expect } from '@jest/globals';
import {
  clientToolCall,
  clientToolCallRequest,
  clientToolCallResponse,
} from '../../../../src/api/types/ClientToolCall';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClientToolCall', () => {
  it('round-trips fully populated', () => {
    const value = {
      clientToolCall: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        parameters: { key: {} },
        eventId: 1,
        expectsResponse: true,
      },
      type: 'client_tool_call',
    } as never;
    const wire = clientToolCallRequest.jsonOrThrow(value);
    const roundTripped = clientToolCallResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      clientToolCall: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        parameters: { key: {} },
        eventId: 1,
        expectsResponse: true,
      },
    } as never;
    const wire = clientToolCallRequest.jsonOrThrow(value);
    const roundTripped = clientToolCallResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
