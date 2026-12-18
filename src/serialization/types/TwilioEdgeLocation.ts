import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioEdgeLocation } from '../../api/types/TwilioEdgeLocation';

export const TwilioEdgeLocation: core.serialization.Schema<
  TwilioEdgeLocation.Raw,
  ElevenLabs.TwilioEdgeLocation
> = twilioEdgeLocation;

export declare namespace TwilioEdgeLocation {
  export type Raw =
    | 'ashburn'
    | 'dublin'
    | 'frankfurt'
    | 'sao-paulo'
    | 'singapore'
    | 'sydney'
    | 'tokyo'
    | 'umatilla'
    | 'roaming';
}
