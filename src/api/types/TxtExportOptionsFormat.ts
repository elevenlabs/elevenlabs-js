import * as core from '../../core';

export const TxtExportOptionsFormat = {
  Txt: 'txt',
} as const;

export type TxtExportOptionsFormat =
  (typeof TxtExportOptionsFormat)[keyof typeof TxtExportOptionsFormat];

export const txtExportOptionsFormat: core.serialization.Schema<any, TxtExportOptionsFormat> =
  core.serialization.stringLiteral('txt');
