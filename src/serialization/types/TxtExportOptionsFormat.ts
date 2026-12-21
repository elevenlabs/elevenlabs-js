import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { txtExportOptionsFormat } from '../../api/types/TxtExportOptionsFormat';

export const TxtExportOptionsFormat: core.serialization.Schema<
  TxtExportOptionsFormat.Raw,
  ElevenLabs.TxtExportOptionsFormat
> = txtExportOptionsFormat;

export declare namespace TxtExportOptionsFormat {
  export type Raw = 'txt';
}
