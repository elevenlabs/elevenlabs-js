import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pdfExportOptionsFormat } from '../../api/types/PdfExportOptionsFormat';

export const PdfExportOptionsFormat: core.serialization.Schema<
  PdfExportOptionsFormat.Raw,
  ElevenLabs.PdfExportOptionsFormat
> = pdfExportOptionsFormat;

export declare namespace PdfExportOptionsFormat {
  export type Raw = 'pdf';
}
