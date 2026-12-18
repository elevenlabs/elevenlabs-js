import * as core from '../../core';
import { ExotelApiSubdomain, exotelApiSubdomain } from './ExotelApiSubdomain';

export interface CreateExotelPhoneNumberRequest {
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
  /** Exotel Account SID */
  accountSid: string;
  /** Exotel API Key */
  apiKey: string;
  /** Exotel API Token */
  apiToken: string;
  apiSubdomain: ExotelApiSubdomain;
  /** Exotel applet identifier used in Calls/connect */
  appId: string;
  /** Optional full applet URL override. Defaults to Exotel start_voice URL derived from account SID and app ID. */
  appletUrl?: string;
}
/**
 * zurg schema for the CreateExotelPhoneNumberRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createExotelPhoneNumberRequest: core.serialization.Schema<
  any,
  CreateExotelPhoneNumberRequest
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
  accountSid: core.serialization.property('account_sid', core.serialization.string()),
  apiKey: core.serialization.property('api_key', core.serialization.string()),
  apiToken: core.serialization.property('api_token', core.serialization.string()),
  apiSubdomain: core.serialization.property(
    'api_subdomain',
    core.serialization.lazy(() => exotelApiSubdomain),
  ),
  appId: core.serialization.property('app_id', core.serialization.string()),
  appletUrl: core.serialization.property('applet_url', core.serialization.string().optional()),
});
export const createExotelPhoneNumberRequestResponse = createExotelPhoneNumberRequest;
export const createExotelPhoneNumberRequestRequest = createExotelPhoneNumberRequest;
