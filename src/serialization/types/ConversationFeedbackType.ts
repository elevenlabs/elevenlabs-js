import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationFeedbackType } from '../../api/types/ConversationFeedbackType';

export const ConversationFeedbackType: core.serialization.Schema<
  ConversationFeedbackType.Raw,
  ElevenLabs.ConversationFeedbackType
> = conversationFeedbackType;

export declare namespace ConversationFeedbackType {
  export type Raw = 'thumbs' | 'rating';
}
