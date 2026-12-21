import * as core from '../../core';

export interface TopicEvaluationCriteriaAggregate {
  criteriaId: string;
  successCount?: number;
  failureCount?: number;
  unknownCount?: number;
}
/**
 * zurg schema for the TopicEvaluationCriteriaAggregate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const topicEvaluationCriteriaAggregate: core.serialization.Schema<
  any,
  TopicEvaluationCriteriaAggregate
> = core.serialization.object({
  criteriaId: core.serialization.property('criteria_id', core.serialization.string()),
  successCount: core.serialization.property(
    'success_count',
    core.serialization.number().optional(),
  ),
  failureCount: core.serialization.property(
    'failure_count',
    core.serialization.number().optional(),
  ),
  unknownCount: core.serialization.property(
    'unknown_count',
    core.serialization.number().optional(),
  ),
});
export const topicEvaluationCriteriaAggregateResponse = topicEvaluationCriteriaAggregate;
export const topicEvaluationCriteriaAggregateRequest = topicEvaluationCriteriaAggregate;
