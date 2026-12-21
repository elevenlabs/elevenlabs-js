import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionConversationDirection } from '../../api/types/ReceptionConversationDirection';

export const ReceptionConversationDirection: core.serialization.Schema<
  ReceptionConversationDirection.Raw,
  ElevenLabs.ReceptionConversationDirection
> = receptionConversationDirection;

export declare namespace ReceptionConversationDirection {
  export type Raw = 'inbound' | 'outbound';
}
