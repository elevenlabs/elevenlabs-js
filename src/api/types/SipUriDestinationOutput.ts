import * as core from '../../core';
import {
  SipUriDestinationOutputType,
  sipUriDestinationOutputType,
} from './SipUriDestinationOutputType';

export interface SipUriDestinationOutput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
  type: 'sip_uri';
}
/**
 * zurg schema for the SipUriDestinationOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipUriDestinationOutput: core.serialization.Schema<any, SipUriDestinationOutput> =
  core.serialization.object({
    destination: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, SipUriDestinationOutput>;
export const sipUriDestinationOutputResponse = sipUriDestinationOutput;
export const sipUriDestinationOutputRequest = sipUriDestinationOutput;
