import { describe, it, expect } from '@jest/globals';
import {
  updateTicketRequest,
  updateTicketRequestRequest,
  updateTicketRequestResponse,
} from '../../../../../../../../src/api/resources/customerSupport/resources/tickets/types/UpdateTicketRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateTicketRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit archived', () => {
    const value = {
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subject', () => {
    const value = {
      archived: true,
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      status: 'open',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deadlineAtUnixSecs', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tagIds', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignee', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit secondaryAssignee', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subscribers', () => {
    const value = {
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
    } as never;
    const wire = updateTicketRequestRequest.jsonOrThrow(value);
    const roundTripped = updateTicketRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
