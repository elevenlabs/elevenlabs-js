import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentPhoneNumberIdentifierRequest,
  dependentPhoneNumberIdentifierResponse,
} from '../../api/types/DependentPhoneNumberIdentifier';
import type { TelephonyProvider } from './TelephonyProvider';

export const DependentPhoneNumberIdentifier: core.serialization.Schema<
  DependentPhoneNumberIdentifier.Raw,
  ElevenLabs.DependentPhoneNumberIdentifier
> = dependentPhoneNumberIdentifierResponse;

export declare namespace DependentPhoneNumberIdentifier {
  export interface Raw {
    phone_number_id: string;
    phone_number: string;
    label: string;
    provider: TelephonyProvider.Raw;
  }
}
