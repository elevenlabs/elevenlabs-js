import * as core from '../../core';
import { AsrQuality, asrQuality } from './AsrQuality';
import { AsrProvider, asrProvider } from './AsrProvider';
import { AsrInputFormat, asrInputFormat } from './AsrInputFormat';

export interface AsrConversationalConfigWorkflowOverride {
  /** The quality of the transcription */
  quality?: AsrQuality;
  /** The provider of the transcription service */
  provider?: AsrProvider;
  /** The format of the audio to be transcribed */
  userInputAudioFormat?: AsrInputFormat;
  /** Keywords to boost prediction probability for */
  keywords?: string[];
}
/**
 * zurg schema for the AsrConversationalConfigWorkflowOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const asrConversationalConfigWorkflowOverride: core.serialization.Schema<
  any,
  AsrConversationalConfigWorkflowOverride
> = core.serialization.object({
  quality: core.serialization.lazy(() => asrQuality).optional(),
  provider: core.serialization.lazy(() => asrProvider).optional(),
  userInputAudioFormat: core.serialization.property(
    'user_input_audio_format',
    core.serialization.lazy(() => asrInputFormat).optional(),
  ),
  keywords: core.serialization.list(core.serialization.string()).optional(),
});
export const asrConversationalConfigWorkflowOverrideResponse =
  asrConversationalConfigWorkflowOverride;
export const asrConversationalConfigWorkflowOverrideRequest =
  asrConversationalConfigWorkflowOverride;
