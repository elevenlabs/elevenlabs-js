import * as core from '../../core';
import { AgentIssueStatus, agentIssueStatus } from './AgentIssueStatus';

export interface IssueStatusChangeResponseModel {
  status: AgentIssueStatus;
  changedByUserId?: string;
  changedAtUnixSecs: number;
}
/**
 * zurg schema for the IssueStatusChangeResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const issueStatusChangeResponseModel: core.serialization.Schema<
  any,
  IssueStatusChangeResponseModel
> = core.serialization.object({
  status: core.serialization.lazy(() => agentIssueStatus),
  changedByUserId: core.serialization.property(
    'changed_by_user_id',
    core.serialization.string().optional(),
  ),
  changedAtUnixSecs: core.serialization.property(
    'changed_at_unix_secs',
    core.serialization.number(),
  ),
});
export const issueStatusChangeResponseModelResponse = issueStatusChangeResponseModel;
export const issueStatusChangeResponseModelRequest = issueStatusChangeResponseModel;
