import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { audioIsolationStreamRequestFileFormat } from '../../../../api/resources/audioIsolation/types/AudioIsolationStreamRequestFileFormat';

export const AudioIsolationStreamRequestFileFormat: core.serialization.Schema<
  AudioIsolationStreamRequestFileFormat.Raw,
  ElevenLabs.audioIsolation.AudioIsolationStreamRequestFileFormat
> = audioIsolationStreamRequestFileFormat;

export declare namespace AudioIsolationStreamRequestFileFormat {
  export type Raw = 'pcm_s16le_16' | 'other';
}
