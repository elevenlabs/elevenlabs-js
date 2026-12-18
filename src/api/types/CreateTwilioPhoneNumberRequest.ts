import * as core from '../../core';
import { RegionConfigRequest, regionConfigRequest } from './RegionConfigRequest';

export interface CreateTwilioPhoneNumberRequest {
  /** Phone number */
  phoneNumber: string;
  /** Label for the phone number */
  label: string;
  /** This field is deprecated and will be removed in the future. Whether this phone number supports inbound calls */
  supportsInbound?: boolean;
  /** This field is deprecated and will be removed in the future. Whether this phone number supports outbound calls */
  supportsOutbound?: boolean;
  /** Agent ID to assign the phone number to */
  agentId?: string;
  /** Twilio Account SID (starts with `AC`) or API Key SID (starts with `SK`) */
  sid: string;
  /** Secret paired with `sid`: the Account Auth Token for an Account SID, or the API Key Secret for an API Key SID */
  token: string;
  /** Twilio Account Auth Token, required for API Key imports to validate inbound webhook signatures */
  accountAuthToken?: string;
  /** Twilio Additional Region Configuration */
  regionConfig?: RegionConfigRequest;
  /** Route inbound SMS to ElevenLabs. On by default; set to false to skip SMS configuration for numbers that don't support it. */
  enableSms?: boolean;
}
/**
 * zurg schema for the CreateTwilioPhoneNumberRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createTwilioPhoneNumberRequest: core.serialization.Schema<
  any,
  CreateTwilioPhoneNumberRequest
> = core.serialization.object({
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
  label: core.serialization.string(),
  supportsInbound: core.serialization.property(
    'supports_inbound',
    core.serialization.boolean().optional(),
  ),
  supportsOutbound: core.serialization.property(
    'supports_outbound',
    core.serialization.boolean().optional(),
  ),
  agentId: core.serialization.property('agent_id', core.serialization.string().optional()),
  sid: core.serialization.string(),
  token: core.serialization.string(),
  accountAuthToken: core.serialization.property(
    'account_auth_token',
    core.serialization.string().optional(),
  ),
  regionConfig: core.serialization.property(
    'region_config',
    core.serialization.lazy(() => regionConfigRequest).optional(),
  ),
  enableSms: core.serialization.property('enable_sms', core.serialization.boolean().optional()),
});
export const createTwilioPhoneNumberRequestResponse = createTwilioPhoneNumberRequest;
export const createTwilioPhoneNumberRequestRequest = createTwilioPhoneNumberRequest;
