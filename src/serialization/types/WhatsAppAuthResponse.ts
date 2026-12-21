import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppAuthResponseRequest,
  whatsAppAuthResponseResponse,
} from '../../api/types/WhatsAppAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';
import type { WhatsAppAuthResponseProvider } from './WhatsAppAuthResponseProvider';

export const WhatsAppAuthResponse: core.serialization.Schema<
  WhatsAppAuthResponse.Raw,
  ElevenLabs.WhatsAppAuthResponse
> = whatsAppAuthResponseResponse;

export declare namespace WhatsAppAuthResponse {
  export interface Raw {
    name: string;
    provider?: WhatsAppAuthResponseProvider.Raw | null;
    phone_number_id: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}
