import * as core from '../../core';

export interface MergeAgentIssuesRequestModel {
  /** Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue. */
  sourceIssueIds: string[];
  /** Deprecated: use `source_issue_ids`. */
  sourceTicketIds?: string[];
}
/**
 * zurg schema for the MergeAgentIssuesRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mergeAgentIssuesRequestModel: core.serialization.Schema<
  any,
  MergeAgentIssuesRequestModel
> = core.serialization.object({
  sourceIssueIds: core.serialization.property(
    'source_issue_ids',
    core.serialization.list(core.serialization.string()),
  ),
  sourceTicketIds: core.serialization.property(
    'source_ticket_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const mergeAgentIssuesRequestModelResponse = mergeAgentIssuesRequestModel;
export const mergeAgentIssuesRequestModelRequest = mergeAgentIssuesRequestModel;
