import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  docxExportOptionsRequest,
  docxExportOptionsResponse,
} from '../../api/types/DocxExportOptions';
import type { DocxExportOptionsFormat } from './DocxExportOptionsFormat';

export const DocxExportOptions: core.serialization.Schema<
  DocxExportOptions.Raw,
  ElevenLabs.DocxExportOptions
> = docxExportOptionsResponse as unknown as core.serialization.Schema<
  DocxExportOptions.Raw,
  ElevenLabs.DocxExportOptions
>;

export declare namespace DocxExportOptions {
  export interface Raw {
    include_speakers?: boolean | null;
    include_timestamps?: boolean | null;
    format: DocxExportOptionsFormat.Raw;
    segment_on_silence_longer_than_s?: number | null;
    max_segment_duration_s?: number | null;
    max_segment_chars?: number | null;
  }
}
