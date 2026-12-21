import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createTwilioPhoneNumberRequestRequest,
  createTwilioPhoneNumberRequestResponse,
} from '../../api/types/CreateTwilioPhoneNumberRequest';
import type { RegionConfigRequest } from './RegionConfigRequest';

export const CreateTwilioPhoneNumberRequest: core.serialization.Schema<
  CreateTwilioPhoneNumberRequest.Raw,
  ElevenLabs.CreateTwilioPhoneNumberRequest
> = createTwilioPhoneNumberRequestResponse;

export declare namespace CreateTwilioPhoneNumberRequest {
  export interface Raw {
    phone_number: string;
    label: string;
    supports_inbound?: boolean | null;
    supports_outbound?: boolean | null;
    agent_id?: string | null;
    sid: string;
    token: string;
    account_auth_token?: string | null;
    region_config?: RegionConfigRequest.Raw | null;
    enable_sms?: boolean | null;
  }
}
