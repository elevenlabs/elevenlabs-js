import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationSentimentAnalysisRequest,
  conversationSentimentAnalysisResponse,
} from '../../api/types/ConversationSentimentAnalysis';
import type { ConversationSentimentAnalysisOverallLabel } from './ConversationSentimentAnalysisOverallLabel';

export const ConversationSentimentAnalysis: core.serialization.Schema<
  ConversationSentimentAnalysis.Raw,
  ElevenLabs.ConversationSentimentAnalysis
> = conversationSentimentAnalysisResponse;

export declare namespace ConversationSentimentAnalysis {
  export interface Raw {
    overall_label: ConversationSentimentAnalysisOverallLabel.Raw;
    overall_sentiment_score: number;
    overall_frustration_score: number;
    min_user_sentiment_score: number;
    max_user_frustration_score: number;
    num_scored_user_turns: number;
  }
}
