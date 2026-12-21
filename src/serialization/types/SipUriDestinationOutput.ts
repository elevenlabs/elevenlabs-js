import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipUriDestinationOutputRequest,
  sipUriDestinationOutputResponse,
} from '../../api/types/SipUriDestinationOutput';
import type { SipUriDestinationOutputType } from './SipUriDestinationOutputType';

export const SipUriDestinationOutput: core.serialization.Schema<
  SipUriDestinationOutput.Raw,
  ElevenLabs.SipUriDestinationOutput
> = sipUriDestinationOutputResponse as unknown as core.serialization.Schema<
  SipUriDestinationOutput.Raw,
  ElevenLabs.SipUriDestinationOutput
>;

export declare namespace SipUriDestinationOutput {
  export interface Raw {
    destination: string;
    type: SipUriDestinationOutputType.Raw;
  }
}
