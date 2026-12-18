import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationSentimentAnalysisOverallLabel } from '../../api/types/ConversationSentimentAnalysisOverallLabel';

export const ConversationSentimentAnalysisOverallLabel: core.serialization.Schema<
  ConversationSentimentAnalysisOverallLabel.Raw,
  ElevenLabs.ConversationSentimentAnalysisOverallLabel
> = conversationSentimentAnalysisOverallLabel;

export declare namespace ConversationSentimentAnalysisOverallLabel {
  export type Raw = 'positive' | 'neutral' | 'negative';
}
