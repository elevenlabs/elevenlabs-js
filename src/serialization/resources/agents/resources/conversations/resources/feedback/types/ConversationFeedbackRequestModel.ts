import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  conversationFeedbackRequestModelRequest,
  conversationFeedbackRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/conversations/resources/feedback/types/ConversationFeedbackRequestModel';
import type { UserFeedbackScore } from '../../../../../../../types/UserFeedbackScore';

export const ConversationFeedbackRequestModel: core.serialization.Schema<
  ConversationFeedbackRequestModel.Raw,
  ElevenLabs.agents.conversations.feedback.ConversationFeedbackRequestModel
> = conversationFeedbackRequestModelResponse;

export declare namespace ConversationFeedbackRequestModel {
  export interface Raw {
    feedback?: UserFeedbackScore.Raw | null;
  }
}
