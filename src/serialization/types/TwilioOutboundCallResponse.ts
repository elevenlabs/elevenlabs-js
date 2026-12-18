import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioOutboundCallResponseRequest,
  twilioOutboundCallResponseResponse,
} from '../../api/types/TwilioOutboundCallResponse';

export const TwilioOutboundCallResponse: core.serialization.Schema<
  TwilioOutboundCallResponse.Raw,
  ElevenLabs.TwilioOutboundCallResponse
> = twilioOutboundCallResponseResponse;

export declare namespace TwilioOutboundCallResponse {
  export interface Raw {
    success: boolean;
    message: string;
    conversation_id: string | null;
    callSid: string | null;
  }
}
