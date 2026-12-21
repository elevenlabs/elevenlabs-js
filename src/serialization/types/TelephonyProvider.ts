import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { telephonyProvider } from '../../api/types/TelephonyProvider';

export const TelephonyProvider: core.serialization.Schema<
  TelephonyProvider.Raw,
  ElevenLabs.TelephonyProvider
> = telephonyProvider;

export declare namespace TelephonyProvider {
  export type Raw = 'twilio' | 'sip_trunk' | 'exotel';
}
