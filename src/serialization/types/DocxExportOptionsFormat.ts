import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { docxExportOptionsFormat } from '../../api/types/DocxExportOptionsFormat';

export const DocxExportOptionsFormat: core.serialization.Schema<
  DocxExportOptionsFormat.Raw,
  ElevenLabs.DocxExportOptionsFormat
> = docxExportOptionsFormat;

export declare namespace DocxExportOptionsFormat {
  export type Raw = 'docx';
}
