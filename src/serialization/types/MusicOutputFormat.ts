import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  musicOutputFormatRequest,
  musicOutputFormatResponse,
} from '../../api/types/MusicOutputFormat';
import type { MusicAllowedOutputFormats } from './MusicAllowedOutputFormats';
import type { MusicOutputFormat2 } from './MusicOutputFormat2';

export const MusicOutputFormat: core.serialization.Schema<
  MusicOutputFormat.Raw,
  ElevenLabs.MusicOutputFormat
> = musicOutputFormatResponse;

export declare namespace MusicOutputFormat {
  export type Raw = MusicAllowedOutputFormats.Raw | MusicOutputFormat2.Raw;
}
