import * as core from '../../core';
import { MusicAllowedOutputFormats, musicAllowedOutputFormats } from './MusicAllowedOutputFormats';
import { MusicOutputFormat2, musicOutputFormat2 } from './MusicOutputFormat2';

export type MusicOutputFormat = MusicAllowedOutputFormats | MusicOutputFormat2;

export const musicOutputFormat: core.serialization.Schema<any, MusicOutputFormat> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => musicAllowedOutputFormats),
    core.serialization.lazy(() => musicOutputFormat2),
  ]);
export const musicOutputFormatResponse = musicOutputFormat;
export const musicOutputFormatRequest = musicOutputFormat;
