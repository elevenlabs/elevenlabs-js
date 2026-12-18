import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  htmlExportOptionsRequest,
  htmlExportOptionsResponse,
} from '../../api/types/HtmlExportOptions';
import type { HtmlExportOptionsFormat } from './HtmlExportOptionsFormat';

export const HtmlExportOptions: core.serialization.Schema<
  HtmlExportOptions.Raw,
  ElevenLabs.HtmlExportOptions
> = htmlExportOptionsResponse as unknown as core.serialization.Schema<
  HtmlExportOptions.Raw,
  ElevenLabs.HtmlExportOptions
>;

export declare namespace HtmlExportOptions {
  export interface Raw {
    include_speakers?: boolean | null;
    include_timestamps?: boolean | null;
    format: HtmlExportOptionsFormat.Raw;
    segment_on_silence_longer_than_s?: number | null;
    max_segment_duration_s?: number | null;
    max_segment_chars?: number | null;
  }
}
