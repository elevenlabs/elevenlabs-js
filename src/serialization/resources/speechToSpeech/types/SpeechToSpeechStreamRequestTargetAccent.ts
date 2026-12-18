import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToSpeechStreamRequestTargetAccent } from '../../../../api/resources/speechToSpeech/types/SpeechToSpeechStreamRequestTargetAccent';

export const SpeechToSpeechStreamRequestTargetAccent: core.serialization.Schema<
  SpeechToSpeechStreamRequestTargetAccent.Raw,
  ElevenLabs.speechToSpeech.SpeechToSpeechStreamRequestTargetAccent
> = speechToSpeechStreamRequestTargetAccent;

export declare namespace SpeechToSpeechStreamRequestTargetAccent {
  export type Raw =
    | 'american'
    | 'british'
    | 'australian'
    | 'canadian'
    | 'indian'
    | 'nigerian'
    | 'scottish'
    | 'south_african';
}
