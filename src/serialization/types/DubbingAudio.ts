import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingAudioRequest, dubbingAudioResponse } from '../../api/types/DubbingAudio';
import type { DubbingAudioMessageType } from './DubbingAudioMessageType';

export const DubbingAudio: core.serialization.Schema<DubbingAudio.Raw, ElevenLabs.DubbingAudio> =
  dubbingAudioResponse as unknown as core.serialization.Schema<
    DubbingAudio.Raw,
    ElevenLabs.DubbingAudio
  >;

export declare namespace DubbingAudio {
  export interface Raw {
    message_type: DubbingAudioMessageType.Raw;
    data: string;
    sample_rate: number;
  }
}
