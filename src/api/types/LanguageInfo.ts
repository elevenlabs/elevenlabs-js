import * as core from '../../core';

export interface LanguageInfo {
  /** The language code (e.g. 'en', 'fr', 'es-ES'). */
  code: string;
  /** The human-readable language name (e.g. 'English', 'French', 'Spanish (Spain)'). */
  label: string;
}
/**
 * zurg schema for the LanguageInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languageInfo: core.serialization.Schema<any, LanguageInfo> = core.serialization.object(
  {
    code: core.serialization.string(),
    label: core.serialization.string(),
  },
);
export const languageInfoResponse = languageInfo;
export const languageInfoRequest = languageInfo;
