import * as core from '../../core';

export interface DuplicateSpeechEngineRequest {
  /** Name for the duplicated speech engine. Defaults to the source name. */
  name?: string;
}
/**
 * zurg schema for the DuplicateSpeechEngineRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const duplicateSpeechEngineRequest: core.serialization.Schema<
  any,
  DuplicateSpeechEngineRequest
> = core.serialization.object({
  name: core.serialization.string().optional(),
});
export const duplicateSpeechEngineRequestResponse = duplicateSpeechEngineRequest;
export const duplicateSpeechEngineRequestRequest = duplicateSpeechEngineRequest;
