import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { allowedIps2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/AllowedIps2';

export const AllowedIps2: core.serialization.Schema<
  AllowedIps2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.AllowedIps2
> = allowedIps2;

export declare namespace AllowedIps2 {
  export type Raw = 'clear' | 'no_update';
}
