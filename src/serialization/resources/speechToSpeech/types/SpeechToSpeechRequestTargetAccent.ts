import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToSpeechRequestTargetAccent } from '../../../../api/resources/speechToSpeech/types/SpeechToSpeechRequestTargetAccent';

export const SpeechToSpeechRequestTargetAccent: core.serialization.Schema<
  SpeechToSpeechRequestTargetAccent.Raw,
  ElevenLabs.speechToSpeech.SpeechToSpeechRequestTargetAccent
> = speechToSpeechRequestTargetAccent;

export declare namespace SpeechToSpeechRequestTargetAccent {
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
