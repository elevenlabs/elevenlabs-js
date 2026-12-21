import * as core from '../../core';

export const ConversationTokenPurpose = {
  SignedUrl: 'signed_url',
  ShareableLink: 'shareable_link',
} as const;

export type ConversationTokenPurpose =
  (typeof ConversationTokenPurpose)[keyof typeof ConversationTokenPurpose];

export const conversationTokenPurpose: core.serialization.Schema<any, ConversationTokenPurpose> =
  core.serialization.enum_(['signed_url', 'shareable_link']);
