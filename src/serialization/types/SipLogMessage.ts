import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipLogMessageRequest, sipLogMessageResponse } from '../../api/types/SipLogMessage';
import type { SipLogMessageDirection } from './SipLogMessageDirection';

export const SipLogMessage: core.serialization.Schema<SipLogMessage.Raw, ElevenLabs.SipLogMessage> =
  sipLogMessageResponse;

export declare namespace SipLogMessage {
  export interface Raw {
    call_id: string;
    phone_numbers: string[];
    local_address: string;
    remote_address: string;
    transport: string;
    raw_message: string;
    error_message: string;
    direction: SipLogMessageDirection.Raw;
    created_at_unix_micro: number;
  }
}
