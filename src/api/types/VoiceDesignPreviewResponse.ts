import * as core from '../../core';
import { VoicePreviewResponseModel, voicePreviewResponseModel } from './VoicePreviewResponseModel';

export interface VoiceDesignPreviewResponse {
  /** The previews of the generated voices. */
  previews: VoicePreviewResponseModel[];
  /** The text used to preview the voices. */
  text: string;
}
/**
 * zurg schema for the VoiceDesignPreviewResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceDesignPreviewResponse: core.serialization.Schema<
  any,
  VoiceDesignPreviewResponse
> = core.serialization.object({
  previews: core.serialization.list(core.serialization.lazy(() => voicePreviewResponseModel)),
  text: core.serialization.string(),
});
export const voiceDesignPreviewResponseResponse = voiceDesignPreviewResponse;
export const voiceDesignPreviewResponseRequest = voiceDesignPreviewResponse;
