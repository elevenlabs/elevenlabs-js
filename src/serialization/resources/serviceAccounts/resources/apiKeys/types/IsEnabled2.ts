import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { isEnabled2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/IsEnabled2';

export const IsEnabled2: core.serialization.Schema<
  IsEnabled2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.IsEnabled2
> = isEnabled2;

export declare namespace IsEnabled2 {
  export type Raw = 'no_update';
}
