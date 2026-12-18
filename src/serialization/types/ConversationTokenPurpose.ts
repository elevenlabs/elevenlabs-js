import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationTokenPurpose } from '../../api/types/ConversationTokenPurpose';

export const ConversationTokenPurpose: core.serialization.Schema<
  ConversationTokenPurpose.Raw,
  ElevenLabs.ConversationTokenPurpose
> = conversationTokenPurpose;

export declare namespace ConversationTokenPurpose {
  export type Raw = 'signed_url' | 'shareable_link';
}
