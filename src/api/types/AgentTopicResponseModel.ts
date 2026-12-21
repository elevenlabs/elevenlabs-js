import * as core from '../../core';
import { TopicMetricsAggregate, topicMetricsAggregate } from './TopicMetricsAggregate';

export interface AgentTopicResponseModel {
  topicId: string;
  label: string;
  description: string;
  conversationCount: number;
  parentTopicId?: string;
  x2D?: number;
  y2D?: number;
  metrics?: TopicMetricsAggregate;
  /** Success rate across the topic's evaluation criteria, weighted by scored conversations. Returned regardless of include_evaluation_criteria. */
  successRate?: number;
}
/**
 * zurg schema for the AgentTopicResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentTopicResponseModel: core.serialization.Schema<any, AgentTopicResponseModel> =
  core.serialization.object({
    topicId: core.serialization.property('topic_id', core.serialization.string()),
    label: core.serialization.string(),
    description: core.serialization.string(),
    conversationCount: core.serialization.property(
      'conversation_count',
      core.serialization.number(),
    ),
    parentTopicId: core.serialization.property(
      'parent_topic_id',
      core.serialization.string().optional(),
    ),
    x2D: core.serialization.property('x_2d', core.serialization.number().optional()),
    y2D: core.serialization.property('y_2d', core.serialization.number().optional()),
    metrics: core.serialization.lazy(() => topicMetricsAggregate).optional(),
    successRate: core.serialization.property(
      'success_rate',
      core.serialization.number().optional(),
    ),
  });
export const agentTopicResponseModelResponse = agentTopicResponseModel;
export const agentTopicResponseModelRequest = agentTopicResponseModel;
