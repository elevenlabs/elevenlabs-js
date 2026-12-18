import * as core from '../../core';

export const ConversationInitiationClientDataConversationConfigOverrideTtsModelId = {
  ElevenTurboV2: 'eleven_turbo_v2',
  ElevenTurboV25: 'eleven_turbo_v2_5',
  ElevenFlashV2: 'eleven_flash_v2',
  ElevenFlashV25: 'eleven_flash_v2_5',
  ElevenMultilingualV2: 'eleven_multilingual_v2',
  ElevenV3Conversational: 'eleven_v3_conversational',
  ElevenV4: 'eleven_v4',
  ElevenV4Turbo: 'eleven_v4_turbo',
} as const;

export type ConversationInitiationClientDataConversationConfigOverrideTtsModelId =
  (typeof ConversationInitiationClientDataConversationConfigOverrideTtsModelId)[keyof typeof ConversationInitiationClientDataConversationConfigOverrideTtsModelId];

export const conversationInitiationClientDataConversationConfigOverrideTtsModelId: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideTtsModelId
> = core.serialization.enum_([
  'eleven_turbo_v2',
  'eleven_turbo_v2_5',
  'eleven_flash_v2',
  'eleven_flash_v2_5',
  'eleven_multilingual_v2',
  'eleven_v3_conversational',
  'eleven_v4',
  'eleven_v4_turbo',
]);
