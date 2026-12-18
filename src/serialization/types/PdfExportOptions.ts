import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pdfExportOptionsRequest,
  pdfExportOptionsResponse,
} from '../../api/types/PdfExportOptions';
import type { PdfExportOptionsFormat } from './PdfExportOptionsFormat';

export const PdfExportOptions: core.serialization.Schema<
  PdfExportOptions.Raw,
  ElevenLabs.PdfExportOptions
> = pdfExportOptionsResponse as unknown as core.serialization.Schema<
  PdfExportOptions.Raw,
  ElevenLabs.PdfExportOptions
>;

export declare namespace PdfExportOptions {
  export interface Raw {
    include_speakers?: boolean | null;
    include_timestamps?: boolean | null;
    format: PdfExportOptionsFormat.Raw;
    segment_on_silence_longer_than_s?: number | null;
    max_segment_duration_s?: number | null;
    max_segment_chars?: number | null;
  }
}
