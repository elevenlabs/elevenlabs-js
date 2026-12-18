import * as core from '../../core';

export const DocxExportOptionsFormat = {
  Docx: 'docx',
} as const;

export type DocxExportOptionsFormat =
  (typeof DocxExportOptionsFormat)[keyof typeof DocxExportOptionsFormat];

export const docxExportOptionsFormat: core.serialization.Schema<any, DocxExportOptionsFormat> =
  core.serialization.stringLiteral('docx');
