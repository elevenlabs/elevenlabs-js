import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { telephonyDirection } from '../../api/types/TelephonyDirection';

export const TelephonyDirection: core.serialization.Schema<
  TelephonyDirection.Raw,
  ElevenLabs.TelephonyDirection
> = telephonyDirection;

export declare namespace TelephonyDirection {
  export type Raw = 'inbound' | 'outbound';
}
