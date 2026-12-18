import { describe, it, expect } from '@jest/globals';
import {
  ticketListItemResponse,
  ticketListItemResponseRequest,
  ticketListItemResponseResponse,
} from '../../../../src/api/types/TicketListItemResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketListItemResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      requester: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
      },
      assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      subscribers: [
        { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
      ],
      tagIds: ['test-value'],
      sla: { metric: 'first_response', durationSecs: 1, startedAtUnixSecs: 1, dueAtUnixSecs: 1 },
      deadlineAtUnixSecs: 1,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
    } as never;
    const wire = ticketListItemResponseRequest.jsonOrThrow(value);
    const roundTripped = ticketListItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      requester: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
      },
      assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      subscribers: [
        { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
      ],
      tagIds: ['test-value'],
      sla: { metric: 'first_response', durationSecs: 1, startedAtUnixSecs: 1, dueAtUnixSecs: 1 },
      deadlineAtUnixSecs: 1,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
    } as unknown;
    expect(() => ticketListItemResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
