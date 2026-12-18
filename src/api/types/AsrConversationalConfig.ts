import * as core from '../../core';
import { AsrQuality, asrQuality } from './AsrQuality';
import { AsrProvider, asrProvider } from './AsrProvider';
import { AsrInputFormat, asrInputFormat } from './AsrInputFormat';

export interface AsrConversationalConfig {
  quality?: AsrQuality;
  provider?: AsrProvider;
  userInputAudioFormat?: AsrInputFormat;
  /** Keywords to boost prediction probability for */
  keywords?: string[];
}
/**
 * zurg schema for the AsrConversationalConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const asrConversationalConfig: core.serialization.Schema<any, AsrConversationalConfig> =
  core.serialization.object({
    quality: core.serialization.lazy(() => asrQuality).optional(),
    provider: core.serialization.lazy(() => asrProvider).optional(),
    userInputAudioFormat: core.serialization.property(
      'user_input_audio_format',
      core.serialization.lazy(() => asrInputFormat).optional(),
    ),
    keywords: core.serialization.list(core.serialization.string()).optional(),
  });
export const asrConversationalConfigResponse = asrConversationalConfig;
export const asrConversationalConfigRequest = asrConversationalConfig;
