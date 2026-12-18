import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipTrunkOutboundCallResponseRequest,
  sipTrunkOutboundCallResponseResponse,
} from '../../api/types/SipTrunkOutboundCallResponse';

export const SipTrunkOutboundCallResponse: core.serialization.Schema<
  SipTrunkOutboundCallResponse.Raw,
  ElevenLabs.SipTrunkOutboundCallResponse
> = sipTrunkOutboundCallResponseResponse;

export declare namespace SipTrunkOutboundCallResponse {
  export interface Raw {
    success: boolean;
    message: string;
    conversation_id: string | null;
    sip_call_id: string | null;
  }
}
