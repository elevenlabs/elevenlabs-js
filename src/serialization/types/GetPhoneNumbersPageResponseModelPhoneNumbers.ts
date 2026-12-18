import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getPhoneNumbersPageResponseModelPhoneNumbersItem } from '../../api/types/GetPhoneNumbersPageResponseModelPhoneNumbersItem';
import type { GetPhoneNumbersPageResponseModelPhoneNumbersItem } from './GetPhoneNumbersPageResponseModelPhoneNumbersItem';

export const GetPhoneNumbersPageResponseModelPhoneNumbers: core.serialization.Schema<
  GetPhoneNumbersPageResponseModelPhoneNumbers.Raw,
  ElevenLabs.GetPhoneNumbersPageResponseModelPhoneNumbers
> = core.serialization.list(
  core.serialization.lazy(() => getPhoneNumbersPageResponseModelPhoneNumbersItem),
);

export declare namespace GetPhoneNumbersPageResponseModelPhoneNumbers {
  export type Raw = GetPhoneNumbersPageResponseModelPhoneNumbersItem.Raw[];
}
