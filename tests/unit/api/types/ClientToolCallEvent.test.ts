import { describe, it, expect } from '@jest/globals';
import {
  clientToolCallEvent,
  clientToolCallEventRequest,
  clientToolCallEventResponse,
} from '../../../../src/api/types/ClientToolCallEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClientToolCallEvent', () => {
  it('round-trips fully populated', () => {
    const value = {
      clientToolCall: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        parameters: { key: {} },
        eventId: 1,
        expectsResponse: true,
      },
    } as never;
    const wire = clientToolCallEventRequest.jsonOrThrow(value);
    const roundTripped = clientToolCallEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
