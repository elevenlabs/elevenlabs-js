import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mediaCodec } from '../../api/types/MediaCodec';

export const MediaCodec: core.serialization.Schema<MediaCodec.Raw, ElevenLabs.MediaCodec> =
  mediaCodec;

export declare namespace MediaCodec {
  export type Raw = 'G722/8000' | 'PCMU/8000' | 'PCMA/8000';
}
