import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { audioIsolationRequestFileFormat } from '../../../../api/resources/audioIsolation/types/AudioIsolationRequestFileFormat';

export const AudioIsolationRequestFileFormat: core.serialization.Schema<
  AudioIsolationRequestFileFormat.Raw,
  ElevenLabs.audioIsolation.AudioIsolationRequestFileFormat
> = audioIsolationRequestFileFormat;

export declare namespace AudioIsolationRequestFileFormat {
  export type Raw = 'pcm_s16le_16' | 'other';
}
