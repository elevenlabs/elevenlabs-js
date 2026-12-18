import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  topicEvaluationCriteriaAggregateRequest,
  topicEvaluationCriteriaAggregateResponse,
} from '../../api/types/TopicEvaluationCriteriaAggregate';

export const TopicEvaluationCriteriaAggregate: core.serialization.Schema<
  TopicEvaluationCriteriaAggregate.Raw,
  ElevenLabs.TopicEvaluationCriteriaAggregate
> = topicEvaluationCriteriaAggregateResponse;

export declare namespace TopicEvaluationCriteriaAggregate {
  export interface Raw {
    criteria_id: string;
    success_count?: number | null;
    failure_count?: number | null;
    unknown_count?: number | null;
  }
}
