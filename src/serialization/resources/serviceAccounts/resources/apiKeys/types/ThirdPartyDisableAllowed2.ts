import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { thirdPartyDisableAllowed2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/ThirdPartyDisableAllowed2';

export const ThirdPartyDisableAllowed2: core.serialization.Schema<
  ThirdPartyDisableAllowed2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.ThirdPartyDisableAllowed2
> = thirdPartyDisableAllowed2;

export declare namespace ThirdPartyDisableAllowed2 {
  export type Raw = 'clear' | 'no_update';
}
