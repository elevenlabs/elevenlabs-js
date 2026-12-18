import * as core from '../../core';

export interface WidgetTextContentsTranslation {
  /** The source text each translated field was derived from */
  source?: Record<string, string>;
  /** The last auto-translated output for each translated field */
  text?: Record<string, string>;
}
/**
 * zurg schema for the WidgetTextContentsTranslation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetTextContentsTranslation: core.serialization.Schema<
  any,
  WidgetTextContentsTranslation
> = core.serialization.object({
  source: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  text: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
});
export const widgetTextContentsTranslationResponse = widgetTextContentsTranslation;
export const widgetTextContentsTranslationRequest = widgetTextContentsTranslation;
