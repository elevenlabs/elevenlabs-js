import * as core from '../../core';
import { SipMediaEncryptionEnum, sipMediaEncryptionEnum } from './SipMediaEncryptionEnum';

export interface GetPhoneNumberInboundSipTrunkConfigResponseModel {
  /** List of IP addresses that are allowed to use the trunk. Each item in the list can be an individual IP address or a Classless Inter-Domain Routing notation representing a CIDR block. */
  allowedAddresses: string[];
  /** List of phone numbers that are allowed to use the trunk. */
  allowedNumbers?: string[];
  mediaEncryption: SipMediaEncryptionEnum;
  /** Whether authentication credentials are configured */
  hasAuthCredentials: boolean;
  /** SIP trunk username (if available) */
  username?: string;
  /** Domains of remote SIP servers used to validate TLS certificates. */
  remoteDomains?: string[];
  /** Map of dynamic variable name to header name for attributes_to_headers */
  attributesToHeaders?: Record<string, string>;
}
/**
 * zurg schema for the GetPhoneNumberInboundSipTrunkConfigResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPhoneNumberInboundSipTrunkConfigResponseModel: core.serialization.Schema<
  any,
  GetPhoneNumberInboundSipTrunkConfigResponseModel
> = core.serialization.object({
  allowedAddresses: core.serialization.property(
    'allowed_addresses',
    core.serialization.list(core.serialization.string()),
  ),
  allowedNumbers: core.serialization.property(
    'allowed_numbers',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  mediaEncryption: core.serialization.property(
    'media_encryption',
    core.serialization.lazy(() => sipMediaEncryptionEnum),
  ),
  hasAuthCredentials: core.serialization.property(
    'has_auth_credentials',
    core.serialization.boolean(),
  ),
  username: core.serialization.string().optional(),
  remoteDomains: core.serialization.property(
    'remote_domains',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  attributesToHeaders: core.serialization.property(
    'attributes_to_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
});
export const getPhoneNumberInboundSipTrunkConfigResponseModelResponse =
  getPhoneNumberInboundSipTrunkConfigResponseModel;
export const getPhoneNumberInboundSipTrunkConfigResponseModelRequest =
  getPhoneNumberInboundSipTrunkConfigResponseModel;
