import * as core from '../../core';

export interface TranslatedString {
  value: string;
}
/**
 * zurg schema for the TranslatedString model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translatedString: core.serialization.Schema<any, TranslatedString> =
  core.serialization.object({
    value: core.serialization.string(),
  });
export const translatedStringResponse = translatedString;
export const translatedStringRequest = translatedString;
