import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { htmlExportOptionsFormat } from '../../api/types/HtmlExportOptionsFormat';

export const HtmlExportOptionsFormat: core.serialization.Schema<
  HtmlExportOptionsFormat.Raw,
  ElevenLabs.HtmlExportOptionsFormat
> = htmlExportOptionsFormat;

export declare namespace HtmlExportOptionsFormat {
  export type Raw = 'html';
}
