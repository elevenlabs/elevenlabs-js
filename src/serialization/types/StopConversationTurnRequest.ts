import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  stopConversationTurnRequestRequest,
  stopConversationTurnRequestResponse,
} from '../../api/types/StopConversationTurnRequest';

export const StopConversationTurnRequest: core.serialization.Schema<
  StopConversationTurnRequest.Raw,
  ElevenLabs.StopConversationTurnRequest
> = stopConversationTurnRequestResponse;

export declare namespace StopConversationTurnRequest {
  export interface Raw {
    turn_id?: string | null;
  }
}
