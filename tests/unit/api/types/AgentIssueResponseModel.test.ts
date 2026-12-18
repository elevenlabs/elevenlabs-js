import { describe, it, expect } from '@jest/globals';
import {
  agentIssueResponseModel,
  agentIssueResponseModelRequest,
  agentIssueResponseModelResponse,
} from '../../../../src/api/types/AgentIssueResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentIssueResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
    } as never;
    const wire = agentIssueResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentIssueResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit issueType', () => {
    const value = {
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
    } as never;
    const wire = agentIssueResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentIssueResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergedIntoIssueId', () => {
    const value = {
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
    } as never;
    const wire = agentIssueResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentIssueResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergedIntoTicketId', () => {
    const value = {
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
    } as never;
    const wire = agentIssueResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentIssueResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit searchMatch', () => {
    const value = {
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
    } as never;
    const wire = agentIssueResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentIssueResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string issueId', () => {
    const value = {
      issueId: 42,
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
    } as unknown;
    expect(() => agentIssueResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
