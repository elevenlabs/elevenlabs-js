import * as core from '../../core';
import {
  UuiTransferConfigProtocolDiscriminatorMode,
  uuiTransferConfigProtocolDiscriminatorMode,
} from './UuiTransferConfigProtocolDiscriminatorMode';

/**
 * User-to-User Information envelope for SIP REFER transfers (RFC 7433).

Outbound payloads are hex-encoded (the only encoding RFC 7433 defines). The
protocol discriminator axis lets per-platform formats (Talkdesk, Genesys, ...)
be expressed by configuration rather than scattered transfer flags. Further
axes (ASCII encoding, header name, purpose/content parameters) can be added
here without touching the transfer model.
 */
export interface UuiTransferConfig {
  /** UUI payload to send on SIP REFER transfers. Supports inline dynamic variables and is hex-encoded at transfer time. */
  data: string;
  /** Optional one-octet protocol discriminator (two hex digits, e.g. '00'). Required by platforms such as Genesys Cloud, which otherwise strip the first octet of the payload. Leave unset for platforms like Talkdesk that expect a bare hex payload. */
  protocolDiscriminator?: string;
  /** How to attach protocol_discriminator. 'prefix' prepends the octet to the hex payload (User-to-User=XX<hex>;encoding=hex). 'pd_parameter' sends it as a separate parameter (User-to-User=<hex>;pd=XX;encoding=hex). Ignored when protocol_discriminator is unset. */
  protocolDiscriminatorMode?: UuiTransferConfigProtocolDiscriminatorMode;
}
/**
 * zurg schema for the UuiTransferConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const uuiTransferConfig: core.serialization.Schema<any, UuiTransferConfig> =
  core.serialization.object({
    data: core.serialization.string(),
    protocolDiscriminator: core.serialization.property(
      'protocol_discriminator',
      core.serialization.string().optional(),
    ),
    protocolDiscriminatorMode: core.serialization.property(
      'protocol_discriminator_mode',
      core.serialization.lazy(() => uuiTransferConfigProtocolDiscriminatorMode).optional(),
    ),
  });
export const uuiTransferConfigResponse = uuiTransferConfig;
export const uuiTransferConfigRequest = uuiTransferConfig;
