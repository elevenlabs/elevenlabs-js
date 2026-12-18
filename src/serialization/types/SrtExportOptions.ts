import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  srtExportOptionsRequest,
  srtExportOptionsResponse,
} from '../../api/types/SrtExportOptions';
import type { SrtExportOptionsFormat } from './SrtExportOptionsFormat';

export const SrtExportOptions: core.serialization.Schema<
  SrtExportOptions.Raw,
  ElevenLabs.SrtExportOptions
> = srtExportOptionsResponse as unknown as core.serialization.Schema<
  SrtExportOptions.Raw,
  ElevenLabs.SrtExportOptions
>;

export declare namespace SrtExportOptions {
  export interface Raw {
    max_characters_per_line?: number | null;
    include_speakers?: boolean | null;
    include_timestamps?: boolean | null;
    format: SrtExportOptionsFormat.Raw;
    segment_on_silence_longer_than_s?: number | null;
    max_segment_duration_s?: number | null;
    max_segment_chars?: number | null;
  }
}
