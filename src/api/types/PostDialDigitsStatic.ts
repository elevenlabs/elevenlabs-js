import * as core from '../../core';

export interface PostDialDigitsStatic {
  /** DTMF digits to send after call connects (e.g., 'ww1234' for extension) */
  value: string;
}
/**
 * zurg schema for the PostDialDigitsStatic model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const postDialDigitsStatic: core.serialization.Schema<any, PostDialDigitsStatic> =
  core.serialization.object({
    value: core.serialization.string(),
  });
export const postDialDigitsStaticResponse = postDialDigitsStatic;
export const postDialDigitsStaticRequest = postDialDigitsStatic;
