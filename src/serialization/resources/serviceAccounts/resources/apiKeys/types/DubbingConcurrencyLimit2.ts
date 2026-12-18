import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { dubbingConcurrencyLimit2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/DubbingConcurrencyLimit2';

export const DubbingConcurrencyLimit2: core.serialization.Schema<
  DubbingConcurrencyLimit2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.DubbingConcurrencyLimit2
> = dubbingConcurrencyLimit2;

export declare namespace DubbingConcurrencyLimit2 {
  export type Raw = 'clear' | 'no_update';
}
