import { describe, it, expect } from '@jest/globals';
import {
  getTicketResponse,
  getTicketResponseRequest,
  getTicketResponseResponse,
} from '../../../../src/api/types/GetTicketResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetTicketResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      subject: 'test-value',
      description: 'test-value',
      status: 'open',
      priority: 'low',
      requester: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
      },
      tagIds: ['test-value'],
      assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      subscribers: [
        { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
      ],
      sla: { metric: 'first_response', durationSecs: 1, startedAtUnixSecs: 1, dueAtUnixSecs: 1 },
      deadlineAtUnixSecs: 1,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      events: [
        {
          id: 'test-value',
          visibility: 'public',
          author: {
            id: 'test-value',
            firstName: 'test-value',
            lastName: 'test-value',
            fullName: 'test-value',
            email: 'test-value',
            type: 'requester',
          },
          createdAtUnixSecs: 1,
          type: 'message',
          body: 'test-value',
        },
      ],
    } as never;
    const wire = getTicketResponseRequest.jsonOrThrow(value);
    const roundTripped = getTicketResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      subject: 'test-value',
      description: 'test-value',
      status: 'open',
      priority: 'low',
      requester: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
      },
      tagIds: ['test-value'],
      assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      subscribers: [
        { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
      ],
      sla: { metric: 'first_response', durationSecs: 1, startedAtUnixSecs: 1, dueAtUnixSecs: 1 },
      deadlineAtUnixSecs: 1,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      events: [
        {
          id: 'test-value',
          visibility: 'public',
          author: {
            id: 'test-value',
            firstName: 'test-value',
            lastName: 'test-value',
            fullName: 'test-value',
            email: 'test-value',
            type: 'requester',
          },
          createdAtUnixSecs: 1,
          type: 'message',
          body: 'test-value',
        },
      ],
    } as unknown;
    expect(() => getTicketResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
