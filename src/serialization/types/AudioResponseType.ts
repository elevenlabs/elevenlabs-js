import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioResponseType } from '../../api/types/AudioResponseType';

export const AudioResponseType: core.serialization.Schema<
  AudioResponseType.Raw,
  ElevenLabs.AudioResponseType
> = audioResponseType;

export declare namespace AudioResponseType {
  export type Raw = 'audio';
}
