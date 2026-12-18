import * as core from '../../core';
import { ConversationFeedbackType, conversationFeedbackType } from './ConversationFeedbackType';
import { UserFeedbackScore, userFeedbackScore } from './UserFeedbackScore';

export interface ConversationHistoryFeedbackCommonModel {
  type?: ConversationFeedbackType;
  overallScore?: UserFeedbackScore;
  likes?: number;
  dislikes?: number;
  rating?: number;
  comment?: string;
}
/**
 * zurg schema for the ConversationHistoryFeedbackCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryFeedbackCommonModel: core.serialization.Schema<
  any,
  ConversationHistoryFeedbackCommonModel
> = core.serialization.object({
  type: core.serialization.lazy(() => conversationFeedbackType).optional(),
  overallScore: core.serialization.property(
    'overall_score',
    core.serialization.lazy(() => userFeedbackScore).optional(),
  ),
  likes: core.serialization.number().optional(),
  dislikes: core.serialization.number().optional(),
  rating: core.serialization.number().optional(),
  comment: core.serialization.string().optional(),
});
export const conversationHistoryFeedbackCommonModelResponse =
  conversationHistoryFeedbackCommonModel;
export const conversationHistoryFeedbackCommonModelRequest = conversationHistoryFeedbackCommonModel;
