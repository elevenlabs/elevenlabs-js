import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionConversationDetailDirection } from '../../api/types/ReceptionConversationDetailDirection';

export const ReceptionConversationDetailDirection: core.serialization.Schema<
  ReceptionConversationDetailDirection.Raw,
  ElevenLabs.ReceptionConversationDetailDirection
> = receptionConversationDetailDirection;

export declare namespace ReceptionConversationDetailDirection {
  export type Raw = 'inbound' | 'outbound';
}
