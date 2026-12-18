import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { phoneNumberSortBy } from '../../api/types/PhoneNumberSortBy';

export const PhoneNumberSortBy: core.serialization.Schema<
  PhoneNumberSortBy.Raw,
  ElevenLabs.PhoneNumberSortBy
> = phoneNumberSortBy;

export declare namespace PhoneNumberSortBy {
  export type Raw = 'label' | 'phone_number';
}
