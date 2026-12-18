import * as core from '../../core';
import { SipTrunkTransportEnum, sipTrunkTransportEnum } from './SipTrunkTransportEnum';
import { SipMediaEncryptionEnum, sipMediaEncryptionEnum } from './SipMediaEncryptionEnum';
import { MediaCodec, mediaCodec } from './MediaCodec';

/**
 * SIP Trunk configuration details for a phone number
 */
export interface GetPhoneNumberOutboundSipTrunkConfigResponseModel {
  /** Hostname or IP the SIP INVITE is sent to */
  address: string;
  transport: SipTrunkTransportEnum;
  mediaEncryption: SipMediaEncryptionEnum;
  /** SIP headers for INVITE request */
  headers?: Record<string, string>;
  /** Map of dynamic variable name to header name for attributes_to_headers */
  attributesToHeaders?: Record<string, string>;
  /** Whether authentication credentials are configured */
  hasAuthCredentials: boolean;
  /** SIP trunk username (if available) */
  username?: string;
  /** Whether a LiveKit SIP outbound trunk is configured */
  hasOutboundTrunk?: boolean;
  /** Media codecs that are offered in the SDP for outbound calls. If empty, all supported codecs are offered. */
  enabledCodecs?: MediaCodec[];
}
/**
 * zurg schema for the GetPhoneNumberOutboundSipTrunkConfigResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPhoneNumberOutboundSipTrunkConfigResponseModel: core.serialization.Schema<
  any,
  GetPhoneNumberOutboundSipTrunkConfigResponseModel
> = core.serialization.object({
  address: core.serialization.string(),
  transport: core.serialization.lazy(() => sipTrunkTransportEnum),
  mediaEncryption: core.serialization.property(
    'media_encryption',
    core.serialization.lazy(() => sipMediaEncryptionEnum),
  ),
  headers: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  attributesToHeaders: core.serialization.property(
    'attributes_to_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  hasAuthCredentials: core.serialization.property(
    'has_auth_credentials',
    core.serialization.boolean(),
  ),
  username: core.serialization.string().optional(),
  hasOutboundTrunk: core.serialization.property(
    'has_outbound_trunk',
    core.serialization.boolean().optional(),
  ),
  enabledCodecs: core.serialization.property(
    'enabled_codecs',
    core.serialization.list(core.serialization.lazy(() => mediaCodec)).optional(),
  ),
});
export const getPhoneNumberOutboundSipTrunkConfigResponseModelResponse =
  getPhoneNumberOutboundSipTrunkConfigResponseModel;
export const getPhoneNumberOutboundSipTrunkConfigResponseModelRequest =
  getPhoneNumberOutboundSipTrunkConfigResponseModel;
