import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { spellingPatience } from '../../api/types/SpellingPatience';

export const SpellingPatience: core.serialization.Schema<
  SpellingPatience.Raw,
  ElevenLabs.SpellingPatience
> = spellingPatience;

export declare namespace SpellingPatience {
  export type Raw = 'auto' | 'off';
}
