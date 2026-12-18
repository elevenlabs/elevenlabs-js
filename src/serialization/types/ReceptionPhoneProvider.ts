import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionPhoneProvider } from '../../api/types/ReceptionPhoneProvider';

export const ReceptionPhoneProvider: core.serialization.Schema<
  ReceptionPhoneProvider.Raw,
  ElevenLabs.ReceptionPhoneProvider
> = receptionPhoneProvider;

export declare namespace ReceptionPhoneProvider {
  export type Raw = 'twilio' | 'sip_trunk';
}
