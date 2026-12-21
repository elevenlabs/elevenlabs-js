import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelOutboundCallResponseRequest,
  exotelOutboundCallResponseResponse,
} from '../../api/types/ExotelOutboundCallResponse';

export const ExotelOutboundCallResponse: core.serialization.Schema<
  ExotelOutboundCallResponse.Raw,
  ElevenLabs.ExotelOutboundCallResponse
> = exotelOutboundCallResponseResponse;

export declare namespace ExotelOutboundCallResponse {
  export interface Raw {
    success: boolean;
    message: string;
    conversation_id: string | null;
    callSid: string | null;
  }
}
