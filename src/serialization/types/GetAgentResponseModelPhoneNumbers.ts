import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getAgentResponseModelPhoneNumbersItem } from '../../api/types/GetAgentResponseModelPhoneNumbersItem';
import type { GetAgentResponseModelPhoneNumbersItem } from './GetAgentResponseModelPhoneNumbersItem';

export const GetAgentResponseModelPhoneNumbers: core.serialization.Schema<
  GetAgentResponseModelPhoneNumbers.Raw,
  ElevenLabs.GetAgentResponseModelPhoneNumbers
> = core.serialization.list(core.serialization.lazy(() => getAgentResponseModelPhoneNumbersItem));

export declare namespace GetAgentResponseModelPhoneNumbers {
  export type Raw = GetAgentResponseModelPhoneNumbersItem.Raw[];
}
