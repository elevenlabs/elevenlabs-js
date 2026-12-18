import * as core from '../../core';
import { AgentTopicResponseModel, agentTopicResponseModel } from './AgentTopicResponseModel';

export interface GetAgentTopicsResponseModel {
  topics: AgentTopicResponseModel[];
  windowStartUnixSecs: number;
  windowEndUnixSecs: number;
  /** Number of daily topic-discovery runs the returned metrics were summed over. */
  aggregatedRunCount?: number;
  hasMore?: boolean;
  nextCursor?: string;
}
/**
 * zurg schema for the GetAgentTopicsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentTopicsResponseModel: core.serialization.Schema<
  any,
  GetAgentTopicsResponseModel
> = core.serialization.object({
  topics: core.serialization.list(core.serialization.lazy(() => agentTopicResponseModel)),
  windowStartUnixSecs: core.serialization.property(
    'window_start_unix_secs',
    core.serialization.number(),
  ),
  windowEndUnixSecs: core.serialization.property(
    'window_end_unix_secs',
    core.serialization.number(),
  ),
  aggregatedRunCount: core.serialization.property(
    'aggregated_run_count',
    core.serialization.number().optional(),
  ),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const getAgentTopicsResponseModelResponse = getAgentTopicsResponseModel;
export const getAgentTopicsResponseModelRequest = getAgentTopicsResponseModel;
