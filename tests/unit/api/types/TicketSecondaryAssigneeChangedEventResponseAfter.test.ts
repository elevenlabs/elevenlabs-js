import { describe, it, expect } from '@jest/globals';
import {
  ticketSecondaryAssigneeChangedEventResponseAfter,
  ticketSecondaryAssigneeChangedEventResponseAfterRequest,
  ticketSecondaryAssigneeChangedEventResponseAfterResponse,
} from '../../../../src/api/types/TicketSecondaryAssigneeChangedEventResponseAfter';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketSecondaryAssigneeChangedEventResponseAfter', () => {
  it('accepts branch: TicketAiAgentAssigneeResponse', () => {
    const value = { type: 'ai_agent', id: 'test-value', name: 'test-value' } as never;
    expect(() =>
      ticketSecondaryAssigneeChangedEventResponseAfterResponse.parseOrThrow(
        ticketSecondaryAssigneeChangedEventResponseAfterRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketHumanAgentAssigneeResponse', () => {
    const value = {
      type: 'human_agent',
      id: 'test-value',
      name: 'test-value',
      email: 'test-value',
    } as never;
    expect(() =>
      ticketSecondaryAssigneeChangedEventResponseAfterResponse.parseOrThrow(
        ticketSecondaryAssigneeChangedEventResponseAfterRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
