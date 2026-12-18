import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingAudioOutputErrorMessageType } from '../../api/types/DubbingAudioOutputErrorMessageType';

export const DubbingAudioOutputErrorMessageType: core.serialization.Schema<
  DubbingAudioOutputErrorMessageType.Raw,
  ElevenLabs.DubbingAudioOutputErrorMessageType
> = dubbingAudioOutputErrorMessageType;

export declare namespace DubbingAudioOutputErrorMessageType {
  export type Raw = 'audio_output_error';
}
