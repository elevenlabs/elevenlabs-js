import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  musicAllowedOutputFormatsRequest,
  musicAllowedOutputFormatsResponse,
} from '../../api/types/MusicAllowedOutputFormats';
import type { AllowedOutputFormats } from './AllowedOutputFormats';
import type { MusicOnlyOutputFormats } from './MusicOnlyOutputFormats';

export const MusicAllowedOutputFormats: core.serialization.Schema<
  MusicAllowedOutputFormats.Raw,
  ElevenLabs.MusicAllowedOutputFormats
> = musicAllowedOutputFormatsResponse;

export declare namespace MusicAllowedOutputFormats {
  export type Raw = AllowedOutputFormats.Raw | MusicOnlyOutputFormats.Raw;
}
