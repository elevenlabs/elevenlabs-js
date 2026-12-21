import * as core from '../../core';
import { SipMediaEncryptionEnum, sipMediaEncryptionEnum } from './SipMediaEncryptionEnum';
import {
  SipTrunkCredentialsRequestModel,
  sipTrunkCredentialsRequestModel,
} from './SipTrunkCredentialsRequestModel';

export interface InboundSipTrunkConfigRequestModel {
  /** List of IP addresses that are allowed to use the trunk. Each item in the list can be an individual IP address or a Classless Inter-Domain Routing notation representing a CIDR block. */
  allowedAddresses?: string[];
  /** List of phone numbers that are allowed to use the trunk. */
  allowedNumbers?: string[];
  mediaEncryption?: SipMediaEncryptionEnum;
  /** Optional digest authentication credentials (username/password). */
  credentials?: SipTrunkCredentialsRequestModel;
  /** Domains of remote SIP servers used to validate TLS certificates. */
  remoteDomains?: string[];
  /** Map of dynamic variable name to header name for attributes_to_headers */
  attributesToHeaders?: Record<string, string>;
}
/**
 * zurg schema for the InboundSipTrunkConfigRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const inboundSipTrunkConfigRequestModel: core.serialization.Schema<
  any,
  InboundSipTrunkConfigRequestModel
> = core.serialization.object({
  allowedAddresses: core.serialization.property(
    'allowed_addresses',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  allowedNumbers: core.serialization.property(
    'allowed_numbers',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  mediaEncryption: core.serialization.property(
    'media_encryption',
    core.serialization.lazy(() => sipMediaEncryptionEnum).optional(),
  ),
  credentials: core.serialization.lazy(() => sipTrunkCredentialsRequestModel).optional(),
  remoteDomains: core.serialization.property(
    'remote_domains',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  attributesToHeaders: core.serialization.property(
    'attributes_to_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
});
export const inboundSipTrunkConfigRequestModelResponse = inboundSipTrunkConfigRequestModel;
export const inboundSipTrunkConfigRequestModelRequest = inboundSipTrunkConfigRequestModel;
