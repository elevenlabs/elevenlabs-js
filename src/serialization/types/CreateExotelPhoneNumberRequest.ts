import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createExotelPhoneNumberRequestRequest,
  createExotelPhoneNumberRequestResponse,
} from '../../api/types/CreateExotelPhoneNumberRequest';
import type { ExotelApiSubdomain } from './ExotelApiSubdomain';

export const CreateExotelPhoneNumberRequest: core.serialization.Schema<
  CreateExotelPhoneNumberRequest.Raw,
  ElevenLabs.CreateExotelPhoneNumberRequest
> = createExotelPhoneNumberRequestResponse;

export declare namespace CreateExotelPhoneNumberRequest {
  export interface Raw {
    phone_number: string;
    label: string;
    supports_inbound?: boolean | null;
    supports_outbound?: boolean | null;
    agent_id?: string | null;
    account_sid: string;
    api_key: string;
    api_token: string;
    api_subdomain: ExotelApiSubdomain.Raw;
    app_id: string;
    applet_url?: string | null;
  }
}
