import * as core from '../../core';

export const SipUriDestinationOutputType = {
  SipUri: 'sip_uri',
} as const;

export type SipUriDestinationOutputType =
  (typeof SipUriDestinationOutputType)[keyof typeof SipUriDestinationOutputType];

export const sipUriDestinationOutputType: core.serialization.Schema<
  any,
  SipUriDestinationOutputType
> = core.serialization.stringLiteral('sip_uri');
