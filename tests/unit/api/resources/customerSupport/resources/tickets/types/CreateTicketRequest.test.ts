import { describe, it, expect } from '@jest/globals';
import {
  createTicketRequest,
  createTicketRequestRequest,
  createTicketRequestResponse,
} from '../../../../../../../../src/api/resources/customerSupport/resources/tickets/types/CreateTicketRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTicketRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deadlineAtUnixSecs', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tagIds', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignee', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit secondaryAssignee', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subscribers', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
    } as never;
    const wire = createTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string subject', () => {
    const value = {
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 42,
      description: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as unknown;
    expect(() => createTicketRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
