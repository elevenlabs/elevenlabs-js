import * as core from '../../core';
import {
  SegmentedJsonExportOptions as _SegmentedJsonExportOptions,
  segmentedJsonExportOptions,
} from './SegmentedJsonExportOptions';
import { DocxExportOptions as _DocxExportOptions, docxExportOptions } from './DocxExportOptions';
import { PdfExportOptions as _PdfExportOptions, pdfExportOptions } from './PdfExportOptions';
import { TxtExportOptions as _TxtExportOptions, txtExportOptions } from './TxtExportOptions';
import { HtmlExportOptions as _HtmlExportOptions, htmlExportOptions } from './HtmlExportOptions';
import { SrtExportOptions as _SrtExportOptions, srtExportOptions } from './SrtExportOptions';

export type ExportOptions =
  | ExportOptions.SegmentedJson
  | ExportOptions.Docx
  | ExportOptions.Pdf
  | ExportOptions.Txt
  | ExportOptions.Html
  | ExportOptions.Srt;

export namespace ExportOptions {
  export interface SegmentedJson extends _SegmentedJsonExportOptions {
    format: 'segmented_json';
  }
  export interface Docx extends _DocxExportOptions {
    format: 'docx';
  }
  export interface Pdf extends _PdfExportOptions {
    format: 'pdf';
  }
  export interface Txt extends _TxtExportOptions {
    format: 'txt';
  }
  export interface Html extends _HtmlExportOptions {
    format: 'html';
  }
  export interface Srt extends _SrtExportOptions {
    format: 'srt';
  }
}

export const exportOptions: core.serialization.Schema<any, ExportOptions> =
  core.serialization.union(core.serialization.discriminant('format', 'format'), {
    segmented_json: core.serialization.lazyObject(
      () => segmentedJsonExportOptions as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    docx: core.serialization.lazyObject(
      () => docxExportOptions as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    pdf: core.serialization.lazyObject(
      () => pdfExportOptions as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    txt: core.serialization.lazyObject(
      () => txtExportOptions as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    html: core.serialization.lazyObject(
      () => htmlExportOptions as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    srt: core.serialization.lazyObject(
      () => srtExportOptions as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const exportOptionsResponse = exportOptions;
export const exportOptionsRequest = exportOptions;
