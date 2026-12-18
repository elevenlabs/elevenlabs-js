import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getConversationResponseModelStatus } from '../../api/types/GetConversationResponseModelStatus';

export const GetConversationResponseModelStatus: core.serialization.Schema<
  GetConversationResponseModelStatus.Raw,
  ElevenLabs.GetConversationResponseModelStatus
> = getConversationResponseModelStatus;

export declare namespace GetConversationResponseModelStatus {
  export type Raw = 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed';
}
