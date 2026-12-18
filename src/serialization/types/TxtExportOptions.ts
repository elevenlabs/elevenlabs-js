import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  txtExportOptionsRequest,
  txtExportOptionsResponse,
} from '../../api/types/TxtExportOptions';
import type { TxtExportOptionsFormat } from './TxtExportOptionsFormat';

export const TxtExportOptions: core.serialization.Schema<
  TxtExportOptions.Raw,
  ElevenLabs.TxtExportOptions
> = txtExportOptionsResponse as unknown as core.serialization.Schema<
  TxtExportOptions.Raw,
  ElevenLabs.TxtExportOptions
>;

export declare namespace TxtExportOptions {
  export interface Raw {
    max_characters_per_line?: number | null;
    include_speakers?: boolean | null;
    include_timestamps?: boolean | null;
    format: TxtExportOptionsFormat.Raw;
    segment_on_silence_longer_than_s?: number | null;
    max_segment_duration_s?: number | null;
    max_segment_chars?: number | null;
  }
}
