import * as core from '../../core';

export interface WidgetTermsTranslation {
  sourceHash: string;
  text: string;
}
/**
 * zurg schema for the WidgetTermsTranslation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetTermsTranslation: core.serialization.Schema<any, WidgetTermsTranslation> =
  core.serialization.object({
    sourceHash: core.serialization.property('source_hash', core.serialization.string()),
    text: core.serialization.string(),
  });
export const widgetTermsTranslationResponse = widgetTermsTranslation;
export const widgetTermsTranslationRequest = widgetTermsTranslation;
