import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionConversationStatus } from '../../api/types/ReceptionConversationStatus';

export const ReceptionConversationStatus: core.serialization.Schema<
  ReceptionConversationStatus.Raw,
  ElevenLabs.ReceptionConversationStatus
> = receptionConversationStatus;

export declare namespace ReceptionConversationStatus {
  export type Raw = 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed';
}
