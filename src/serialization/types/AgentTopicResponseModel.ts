import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentTopicResponseModelRequest,
  agentTopicResponseModelResponse,
} from '../../api/types/AgentTopicResponseModel';
import type { TopicMetricsAggregate } from './TopicMetricsAggregate';

export const AgentTopicResponseModel: core.serialization.Schema<
  AgentTopicResponseModel.Raw,
  ElevenLabs.AgentTopicResponseModel
> = agentTopicResponseModelResponse;

export declare namespace AgentTopicResponseModel {
  export interface Raw {
    topic_id: string;
    label: string;
    description: string;
    conversation_count: number;
    parent_topic_id?: string | null;
    x_2d?: number | null;
    y_2d?: number | null;
    metrics?: TopicMetricsAggregate.Raw | null;
    success_rate?: number | null;
  }
}
