import * as core from '../../core';
import { AllowedOutputFormats, allowedOutputFormats } from './AllowedOutputFormats';
import { MusicOnlyOutputFormats, musicOnlyOutputFormats } from './MusicOnlyOutputFormats';

export type MusicAllowedOutputFormats = AllowedOutputFormats | MusicOnlyOutputFormats;

export const musicAllowedOutputFormats: core.serialization.Schema<any, MusicAllowedOutputFormats> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => allowedOutputFormats),
    core.serialization.lazy(() => musicOnlyOutputFormats),
  ]);
export const musicAllowedOutputFormatsResponse = musicAllowedOutputFormats;
export const musicAllowedOutputFormatsRequest = musicAllowedOutputFormats;
