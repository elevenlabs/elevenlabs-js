import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { exportOptions } from '../../api/types/ExportOptions';
import type { ExportOptions } from './ExportOptions';

export const AdditionalFormats: core.serialization.Schema<
  AdditionalFormats.Raw,
  ElevenLabs.AdditionalFormats
> = core.serialization.list(core.serialization.lazy(() => exportOptions));

export declare namespace AdditionalFormats {
  export type Raw = ExportOptions.Raw[];
}
