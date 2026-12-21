import * as core from '../../core';
import { VoiceAccentResponseModel, voiceAccentResponseModel } from './VoiceAccentResponseModel';

export interface GetVoiceAccentsResponseModel {
  /** A list of available voice accents. */
  accents: VoiceAccentResponseModel[];
}
/**
 * zurg schema for the GetVoiceAccentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getVoiceAccentsResponseModel: core.serialization.Schema<
  any,
  GetVoiceAccentsResponseModel
> = core.serialization.object({
  accents: core.serialization.list(core.serialization.lazy(() => voiceAccentResponseModel)),
});
export const getVoiceAccentsResponseModelResponse = getVoiceAccentsResponseModel;
export const getVoiceAccentsResponseModelRequest = getVoiceAccentsResponseModel;
