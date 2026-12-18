import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppCallPermissionRequestRequest,
  whatsAppCallPermissionRequestResponse,
} from '../../api/types/WhatsAppCallPermissionRequest';
import type { WhatsAppCallPermissionRequestState } from './WhatsAppCallPermissionRequestState';

export const WhatsAppCallPermissionRequest: core.serialization.Schema<
  WhatsAppCallPermissionRequest.Raw,
  ElevenLabs.WhatsAppCallPermissionRequest
> = whatsAppCallPermissionRequestResponse;

export declare namespace WhatsAppCallPermissionRequest {
  export interface Raw {
    state: WhatsAppCallPermissionRequestState.Raw;
    requested_at_unix?: number | null;
    responded_at_unix?: number | null;
    permanent?: boolean | null;
    granted_by_user_call?: boolean | null;
  }
}
