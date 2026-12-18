import { describe, it, expect } from '@jest/globals';
import {
  ticketSecondaryAssigneeChangedEventResponseAuthor,
  ticketSecondaryAssigneeChangedEventResponseAuthorRequest,
  ticketSecondaryAssigneeChangedEventResponseAuthorResponse,
} from '../../../../src/api/types/TicketSecondaryAssigneeChangedEventResponseAuthor';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketSecondaryAssigneeChangedEventResponseAuthor', () => {
  it('accepts branch: TicketEventRequesterAuthorResponse', () => {
    const value = {
      id: 'test-value',
      firstName: 'test-value',
      lastName: 'test-value',
      fullName: 'test-value',
      email: 'test-value',
      type: 'requester',
    } as never;
    expect(() =>
      ticketSecondaryAssigneeChangedEventResponseAuthorResponse.parseOrThrow(
        ticketSecondaryAssigneeChangedEventResponseAuthorRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketEventThirdPartyAuthorResponse', () => {
    const value = {
      id: 'test-value',
      firstName: 'test-value',
      lastName: 'test-value',
      fullName: 'test-value',
      email: 'test-value',
      type: 'third_party',
    } as never;
    expect(() =>
      ticketSecondaryAssigneeChangedEventResponseAuthorResponse.parseOrThrow(
        ticketSecondaryAssigneeChangedEventResponseAuthorRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketEventAiAgentAuthorResponse', () => {
    const value = { type: 'ai_agent', id: 'test-value', name: 'test-value' } as never;
    expect(() =>
      ticketSecondaryAssigneeChangedEventResponseAuthorResponse.parseOrThrow(
        ticketSecondaryAssigneeChangedEventResponseAuthorRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketEventHumanAgentAuthorResponse', () => {
    const value = {
      type: 'human_agent',
      id: 'test-value',
      name: 'test-value',
      email: 'test-value',
    } as never;
    expect(() =>
      ticketSecondaryAssigneeChangedEventResponseAuthorResponse.parseOrThrow(
        ticketSecondaryAssigneeChangedEventResponseAuthorRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
