import * as core from '../../core';

export const ConversationFeedbackType = {
  Thumbs: 'thumbs',
  Rating: 'rating',
} as const;

export type ConversationFeedbackType =
  (typeof ConversationFeedbackType)[keyof typeof ConversationFeedbackType];

export const conversationFeedbackType: core.serialization.Schema<any, ConversationFeedbackType> =
  core.serialization.enum_(['thumbs', 'rating']);
