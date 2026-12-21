import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { whatsAppConversationInfoDirection } from '../../api/types/WhatsAppConversationInfoDirection';

export const WhatsAppConversationInfoDirection: core.serialization.Schema<
  WhatsAppConversationInfoDirection.Raw,
  ElevenLabs.WhatsAppConversationInfoDirection
> = whatsAppConversationInfoDirection;

export declare namespace WhatsAppConversationInfoDirection {
  export type Raw = 'inbound' | 'outbound' | 'unknown';
}
