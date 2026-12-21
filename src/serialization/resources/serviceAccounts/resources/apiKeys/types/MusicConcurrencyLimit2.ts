import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { musicConcurrencyLimit2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/MusicConcurrencyLimit2';

export const MusicConcurrencyLimit2: core.serialization.Schema<
  MusicConcurrencyLimit2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.MusicConcurrencyLimit2
> = musicConcurrencyLimit2;

export declare namespace MusicConcurrencyLimit2 {
  export type Raw = 'clear' | 'no_update';
}
