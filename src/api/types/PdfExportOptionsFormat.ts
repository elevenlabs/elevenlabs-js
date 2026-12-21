import * as core from '../../core';

export const PdfExportOptionsFormat = {
  Pdf: 'pdf',
} as const;

export type PdfExportOptionsFormat =
  (typeof PdfExportOptionsFormat)[keyof typeof PdfExportOptionsFormat];

export const pdfExportOptionsFormat: core.serialization.Schema<any, PdfExportOptionsFormat> =
  core.serialization.stringLiteral('pdf');
