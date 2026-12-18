import * as core from '../../core';
import { SimilarVoice, similarVoice } from './SimilarVoice';

export interface SimilarVoicesForSpeakerResponse {
  voices: SimilarVoice[];
}
/**
 * zurg schema for the SimilarVoicesForSpeakerResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const similarVoicesForSpeakerResponse: core.serialization.Schema<
  any,
  SimilarVoicesForSpeakerResponse
> = core.serialization.object({
  voices: core.serialization.list(core.serialization.lazy(() => similarVoice)),
});
export const similarVoicesForSpeakerResponseResponse = similarVoicesForSpeakerResponse;
export const similarVoicesForSpeakerResponseRequest = similarVoicesForSpeakerResponse;
