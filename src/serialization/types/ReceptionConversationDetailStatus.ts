import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionConversationDetailStatus } from '../../api/types/ReceptionConversationDetailStatus';

export const ReceptionConversationDetailStatus: core.serialization.Schema<
  ReceptionConversationDetailStatus.Raw,
  ElevenLabs.ReceptionConversationDetailStatus
> = receptionConversationDetailStatus;

export declare namespace ReceptionConversationDetailStatus {
  export type Raw = 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed';
}
