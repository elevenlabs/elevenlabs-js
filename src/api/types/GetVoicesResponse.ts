import * as core from '../../core';
import { Voice, voice } from './Voice';

export interface GetVoicesResponse {
  /** A list of available voices. */
  voices: Voice[];
}
/**
 * zurg schema for the GetVoicesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getVoicesResponse: core.serialization.Schema<any, GetVoicesResponse> =
  core.serialization.object({
    voices: core.serialization.list(core.serialization.lazy(() => voice)),
  });
export const getVoicesResponseResponse = getVoicesResponse;
export const getVoicesResponseRequest = getVoicesResponse;
