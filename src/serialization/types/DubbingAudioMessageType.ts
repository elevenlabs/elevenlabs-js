import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingAudioMessageType } from '../../api/types/DubbingAudioMessageType';

export const DubbingAudioMessageType: core.serialization.Schema<
  DubbingAudioMessageType.Raw,
  ElevenLabs.DubbingAudioMessageType
> = dubbingAudioMessageType;

export declare namespace DubbingAudioMessageType {
  export type Raw = 'audio';
}
