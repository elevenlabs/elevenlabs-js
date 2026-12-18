import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipUriDestinationOutputType } from '../../api/types/SipUriDestinationOutputType';

export const SipUriDestinationOutputType: core.serialization.Schema<
  SipUriDestinationOutputType.Raw,
  ElevenLabs.SipUriDestinationOutputType
> = sipUriDestinationOutputType;

export declare namespace SipUriDestinationOutputType {
  export type Raw = 'sip_uri';
}
