import { describe, it, expect } from '@jest/globals';
import {
  getTicketResponseEventsItem,
  getTicketResponseEventsItemRequest,
  getTicketResponseEventsItemResponse,
} from '../../../../src/api/types/GetTicketResponseEventsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetTicketResponseEventsItem', () => {
  it('accepts branch: TicketMessageEventResponse', () => {
    const value = {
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
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketCreatedEventResponse', () => {
    const value = {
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
      type: 'ticket_created',
      priority: 'low',
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketDeletedEventResponse', () => {
    const value = {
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
      type: 'ticket_deleted',
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketArchivedEventResponse', () => {
    const value = {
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
      type: 'ticket_archived',
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketAssigneeChangedEventResponse', () => {
    const value = {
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
      type: 'assignee_changed',
      before: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      after: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketSecondaryAssigneeChangedEventResponse', () => {
    const value = {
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
      type: 'secondary_assignee_changed',
      before: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      after: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketSubscribersChangedEventResponse', () => {
    const value = {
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
      type: 'subscribers_changed',
      before: [{ type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' }],
      after: [{ type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' }],
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketSubjectChangedEventResponse', () => {
    const value = {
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
      type: 'subject_changed',
      before: 'test-value',
      after: 'test-value',
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketPriorityChangedEventResponse', () => {
    const value = {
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
      type: 'priority_changed',
      before: 'low',
      after: 'low',
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketStatusChangedEventResponse', () => {
    const value = {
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
      type: 'status_changed',
      before: 'open',
      after: 'open',
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketDeadlineChangedEventResponse', () => {
    const value = {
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
      type: 'deadline_changed',
      before: 1,
      after: 1,
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketTagIdsChangedEventResponse', () => {
    const value = {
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
      type: 'tag_ids_changed',
      before: ['test-value'],
      after: ['test-value'],
    } as never;
    expect(() =>
      getTicketResponseEventsItemResponse.parseOrThrow(
        getTicketResponseEventsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
