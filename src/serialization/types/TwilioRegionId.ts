import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioRegionId } from '../../api/types/TwilioRegionId';

export const TwilioRegionId: core.serialization.Schema<
  TwilioRegionId.Raw,
  ElevenLabs.TwilioRegionId
> = twilioRegionId;

export declare namespace TwilioRegionId {
  export type Raw = 'us1' | 'ie1' | 'au1';
}
