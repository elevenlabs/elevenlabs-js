import * as core from '../../core';
import { SipTrunkTransportEnum, sipTrunkTransportEnum } from './SipTrunkTransportEnum';
import { SipMediaEncryptionEnum, sipMediaEncryptionEnum } from './SipMediaEncryptionEnum';
import {
  SipTrunkCredentialsRequestModel,
  sipTrunkCredentialsRequestModel,
} from './SipTrunkCredentialsRequestModel';
import { MediaCodec, mediaCodec } from './MediaCodec';

export interface OutboundSipTrunkConfigRequestModel {
  /** Hostname or IP the SIP INVITE is sent to. */
  address: string;
  transport?: SipTrunkTransportEnum;
  mediaEncryption?: SipMediaEncryptionEnum;
  /** SIP X-* headers for INVITE request. These headers are sent as-is and may help identify this call. */
  headers?: Record<string, string>;
  /** Map of dynamic variable name to header name for attributes_to_headers */
  attributesToHeaders?: Record<string, string>;
  /** Optional digest authentication credentials (username/password). If not provided, ACL authentication is assumed. */
  credentials?: SipTrunkCredentialsRequestModel;
  /** Media codecs that should be offered in the SDP for outbound calls. If empty, all supported codecs are offered. */
  enabledCodecs?: MediaCodec[];
}
/**
 * zurg schema for the OutboundSipTrunkConfigRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const outboundSipTrunkConfigRequestModel: core.serialization.Schema<
  any,
  OutboundSipTrunkConfigRequestModel
> = core.serialization.object({
  address: core.serialization.string(),
  transport: core.serialization.lazy(() => sipTrunkTransportEnum).optional(),
  mediaEncryption: core.serialization.property(
    'media_encryption',
    core.serialization.lazy(() => sipMediaEncryptionEnum).optional(),
  ),
  headers: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  attributesToHeaders: core.serialization.property(
    'attributes_to_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  credentials: core.serialization.lazy(() => sipTrunkCredentialsRequestModel).optional(),
  enabledCodecs: core.serialization.property(
    'enabled_codecs',
    core.serialization.list(core.serialization.lazy(() => mediaCodec)).optional(),
  ),
});
export const outboundSipTrunkConfigRequestModelResponse = outboundSipTrunkConfigRequestModel;
export const outboundSipTrunkConfigRequestModelRequest = outboundSipTrunkConfigRequestModel;
