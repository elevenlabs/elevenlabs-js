import { describe, it, expect } from '@jest/globals';
import {
  getAgentIssuesPageResponseModel,
  getAgentIssuesPageResponseModelRequest,
  getAgentIssuesPageResponseModelResponse,
} from '../../../../src/api/types/GetAgentIssuesPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAgentIssuesPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      issues: [
        {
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
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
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
        },
      ],
      agentConversationTickets: [
        {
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
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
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
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getAgentIssuesPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentIssuesPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      issues: [
        {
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
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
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
        },
      ],
      agentConversationTickets: [
        {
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
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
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
        },
      ],
      hasMore: true,
    } as never;
    const wire = getAgentIssuesPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentIssuesPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
