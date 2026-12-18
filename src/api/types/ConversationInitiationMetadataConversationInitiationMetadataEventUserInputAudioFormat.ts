import * as core from '../../core';

export const ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat =
  {
    Pcm8000: 'pcm_8000',
    Pcm16000: 'pcm_16000',
    Pcm22050: 'pcm_22050',
    Pcm24000: 'pcm_24000',
    Pcm44100: 'pcm_44100',
    Pcm48000: 'pcm_48000',
    Ulaw8000: 'ulaw_8000',
  } as const;

export type ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat =
  (typeof ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat)[keyof typeof ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat];

export const conversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat: core.serialization.Schema<
  any,
  ConversationInitiationMetadataConversationInitiationMetadataEventUserInputAudioFormat
> = core.serialization.enum_([
  'pcm_8000',
  'pcm_16000',
  'pcm_22050',
  'pcm_24000',
  'pcm_44100',
  'pcm_48000',
  'ulaw_8000',
]);
