import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { exportOptionsRequest, exportOptionsResponse } from '../../api/types/ExportOptions';
import type { DocxExportOptions as _DocxExportOptions } from './DocxExportOptions';
import type { HtmlExportOptions as _HtmlExportOptions } from './HtmlExportOptions';
import type { PdfExportOptions as _PdfExportOptions } from './PdfExportOptions';
import type { SegmentedJsonExportOptions as _SegmentedJsonExportOptions } from './SegmentedJsonExportOptions';
import type { SrtExportOptions as _SrtExportOptions } from './SrtExportOptions';
import type { TxtExportOptions as _TxtExportOptions } from './TxtExportOptions';

export const ExportOptions: core.serialization.Schema<ExportOptions.Raw, ElevenLabs.ExportOptions> =
  exportOptionsResponse;

export declare namespace ExportOptions {
  export type Raw =
    | ExportOptions.SegmentedJson
    | ExportOptions.Docx
    | ExportOptions.Pdf
    | ExportOptions.Txt
    | ExportOptions.Html
    | ExportOptions.Srt;

  export interface SegmentedJson extends _SegmentedJsonExportOptions.Raw {
    format: 'segmented_json';
  }
  export interface Docx extends _DocxExportOptions.Raw {
    format: 'docx';
  }
  export interface Pdf extends _PdfExportOptions.Raw {
    format: 'pdf';
  }
  export interface Txt extends _TxtExportOptions.Raw {
    format: 'txt';
  }
  export interface Html extends _HtmlExportOptions.Raw {
    format: 'html';
  }
  export interface Srt extends _SrtExportOptions.Raw {
    format: 'srt';
  }
}
