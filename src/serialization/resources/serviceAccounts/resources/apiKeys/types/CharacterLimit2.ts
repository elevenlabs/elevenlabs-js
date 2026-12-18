import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { characterLimit2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/CharacterLimit2';

export const CharacterLimit2: core.serialization.Schema<
  CharacterLimit2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.CharacterLimit2
> = characterLimit2;

export declare namespace CharacterLimit2 {
  export type Raw = 'clear' | 'no_update';
}
