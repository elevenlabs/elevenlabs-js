import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateAudioRequest, translateAudioResponse } from '../../api/types/TranslateAudio';
import type { TranslateAudioMessageType } from './TranslateAudioMessageType';

export const TranslateAudio: core.serialization.Schema<
  TranslateAudio.Raw,
  ElevenLabs.TranslateAudio
> = translateAudioResponse as unknown as core.serialization.Schema<
  TranslateAudio.Raw,
  ElevenLabs.TranslateAudio
>;

export declare namespace TranslateAudio {
  export interface Raw {
    message_type: TranslateAudioMessageType.Raw;
    data: string;
    sample_rate: number;
  }
}
