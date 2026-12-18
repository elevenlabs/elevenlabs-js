import * as core from '../../core';
import { AgentIssuePriority, agentIssuePriority } from './AgentIssuePriority';

export interface CreateManualIssueRequestModel {
  /** One-line headline shown in the issues list. Defaults to one derived from qa_comment. */
  title?: string;
  /** What the agent issue is about, e.g. a follow-up task for the agent. */
  qaComment: string;
  /** How urgently the agent issue needs attention. */
  priority?: AgentIssuePriority;
}
/**
 * zurg schema for the CreateManualIssueRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createManualIssueRequestModel: core.serialization.Schema<
  any,
  CreateManualIssueRequestModel
> = core.serialization.object({
  title: core.serialization.string().optional(),
  qaComment: core.serialization.property('qa_comment', core.serialization.string()),
  priority: core.serialization.lazy(() => agentIssuePriority).optional(),
});
export const createManualIssueRequestModelResponse = createManualIssueRequestModel;
export const createManualIssueRequestModelRequest = createManualIssueRequestModel;
