import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  frustratedConversationRefRequest,
  frustratedConversationRefResponse,
} from '../../api/types/FrustratedConversationRef';
import type { FrustratedConversationRefOverallLabel } from './FrustratedConversationRefOverallLabel';

export const FrustratedConversationRef: core.serialization.Schema<
  FrustratedConversationRef.Raw,
  ElevenLabs.FrustratedConversationRef
> = frustratedConversationRefResponse;

export declare namespace FrustratedConversationRef {
  export interface Raw {
    conversation_id: string;
    agent_id: string;
    start_time_unix_secs: number;
    overall_label: FrustratedConversationRefOverallLabel.Raw;
    overall_sentiment_score: number;
    overall_frustration_score: number;
  }
}
