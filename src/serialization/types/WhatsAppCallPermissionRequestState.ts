import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { whatsAppCallPermissionRequestState } from '../../api/types/WhatsAppCallPermissionRequestState';

export const WhatsAppCallPermissionRequestState: core.serialization.Schema<
  WhatsAppCallPermissionRequestState.Raw,
  ElevenLabs.WhatsAppCallPermissionRequestState
> = whatsAppCallPermissionRequestState;

export declare namespace WhatsAppCallPermissionRequestState {
  export type Raw = 'blocked' | 'sent' | 'accepted' | 'declined';
}
