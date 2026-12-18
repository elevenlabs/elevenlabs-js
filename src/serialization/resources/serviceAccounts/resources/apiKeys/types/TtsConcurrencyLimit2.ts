import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { ttsConcurrencyLimit2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/TtsConcurrencyLimit2';

export const TtsConcurrencyLimit2: core.serialization.Schema<
  TtsConcurrencyLimit2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.TtsConcurrencyLimit2
> = ttsConcurrencyLimit2;

export declare namespace TtsConcurrencyLimit2 {
  export type Raw = 'clear' | 'no_update';
}
