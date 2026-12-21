import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { srtExportOptionsFormat } from '../../api/types/SrtExportOptionsFormat';

export const SrtExportOptionsFormat: core.serialization.Schema<
  SrtExportOptionsFormat.Raw,
  ElevenLabs.SrtExportOptionsFormat
> = srtExportOptionsFormat;

export declare namespace SrtExportOptionsFormat {
  export type Raw = 'srt';
}
