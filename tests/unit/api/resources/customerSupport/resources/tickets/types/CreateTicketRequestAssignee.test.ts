import { describe, it, expect } from '@jest/globals';
import {
  createTicketRequestAssignee,
  createTicketRequestAssigneeRequest,
  createTicketRequestAssigneeResponse,
} from '../../../../../../../../src/api/resources/customerSupport/resources/tickets/types/CreateTicketRequestAssignee';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTicketRequestAssignee', () => {
  it('accepts branch: TicketAiAgentAssigneeRequest', () => {
    const value = { id: 'test-value', type: 'ai_agent' } as never;
    expect(() =>
      createTicketRequestAssigneeResponse.parseOrThrow(
        createTicketRequestAssigneeRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketHumanAgentAssigneeRequest', () => {
    const value = { id: 'test-value', type: 'human_agent' } as never;
    expect(() =>
      createTicketRequestAssigneeResponse.parseOrThrow(
        createTicketRequestAssigneeRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
