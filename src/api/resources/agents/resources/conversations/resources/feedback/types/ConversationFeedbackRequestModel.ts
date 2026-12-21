import * as core from '../../../../../../../../core';
import { UserFeedbackScore, userFeedbackScore } from '../../../../../../../types/UserFeedbackScore';

export interface ConversationFeedbackRequestModel {
  /** Either 'like' or 'dislike' to indicate the feedback for the conversation. */
  feedback?: UserFeedbackScore;
}
/**
 * zurg schema for the ConversationFeedbackRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationFeedbackRequestModel: core.serialization.Schema<
  any,
  ConversationFeedbackRequestModel
> = core.serialization.object({
  feedback: core.serialization.lazy(() => userFeedbackScore).optional(),
});
export const conversationFeedbackRequestModelResponse = conversationFeedbackRequestModel;
export const conversationFeedbackRequestModelRequest = conversationFeedbackRequestModel;
