import * as core from '../../core';
import { AgentIssuePriority, agentIssuePriority } from './AgentIssuePriority';

export interface IssuePriorityChangeResponseModel {
  priority?: AgentIssuePriority;
  changedByUserId: string;
  changedAtUnixSecs: number;
}
/**
 * zurg schema for the IssuePriorityChangeResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const issuePriorityChangeResponseModel: core.serialization.Schema<
  any,
  IssuePriorityChangeResponseModel
> = core.serialization.object({
  priority: core.serialization.lazy(() => agentIssuePriority).optional(),
  changedByUserId: core.serialization.property('changed_by_user_id', core.serialization.string()),
  changedAtUnixSecs: core.serialization.property(
    'changed_at_unix_secs',
    core.serialization.number(),
  ),
});
export const issuePriorityChangeResponseModelResponse = issuePriorityChangeResponseModel;
export const issuePriorityChangeResponseModelRequest = issuePriorityChangeResponseModel;
