import * as core from '../../core';

export const SrtExportOptionsFormat = {
  Srt: 'srt',
} as const;

export type SrtExportOptionsFormat =
  (typeof SrtExportOptionsFormat)[keyof typeof SrtExportOptionsFormat];

export const srtExportOptionsFormat: core.serialization.Schema<any, SrtExportOptionsFormat> =
  core.serialization.stringLiteral('srt');
