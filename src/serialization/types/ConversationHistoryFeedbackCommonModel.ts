import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryFeedbackCommonModelRequest,
  conversationHistoryFeedbackCommonModelResponse,
} from '../../api/types/ConversationHistoryFeedbackCommonModel';
import type { ConversationFeedbackType } from './ConversationFeedbackType';
import type { UserFeedbackScore } from './UserFeedbackScore';

export const ConversationHistoryFeedbackCommonModel: core.serialization.Schema<
  ConversationHistoryFeedbackCommonModel.Raw,
  ElevenLabs.ConversationHistoryFeedbackCommonModel
> = conversationHistoryFeedbackCommonModelResponse;

export declare namespace ConversationHistoryFeedbackCommonModel {
  export interface Raw {
    type?: ConversationFeedbackType.Raw | null;
    overall_score?: UserFeedbackScore.Raw | null;
    likes?: number | null;
    dislikes?: number | null;
    rating?: number | null;
    comment?: string | null;
  }
}
