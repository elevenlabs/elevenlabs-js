import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getSipLogMessagesResponseRequest,
  getSipLogMessagesResponseResponse,
} from '../../api/types/GetSipLogMessagesResponse';
import type { SipLogMessage } from './SipLogMessage';

export const GetSipLogMessagesResponse: core.serialization.Schema<
  GetSipLogMessagesResponse.Raw,
  ElevenLabs.GetSipLogMessagesResponse
> = getSipLogMessagesResponseResponse;

export declare namespace GetSipLogMessagesResponse {
  export interface Raw {
    sip_messages: SipLogMessage.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
