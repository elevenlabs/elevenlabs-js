import * as core from '../../core';
import { WidgetTextContents, widgetTextContents } from './WidgetTextContents';

export interface WidgetLanguagePresetResponse {
  firstMessage?: string;
  /** The text contents for the selected language */
  textContents?: WidgetTextContents;
  /** The text to display for terms and conditions in this language */
  termsText?: string;
  /** The HTML to display for terms and conditions in this language */
  termsHtml?: string;
  /** The key to display for terms and conditions in this language */
  termsKey?: string;
}
/**
 * zurg schema for the WidgetLanguagePresetResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetLanguagePresetResponse_3: core.serialization.Schema<
  any,
  WidgetLanguagePresetResponse
> = core.serialization.object({
  firstMessage: core.serialization.property(
    'first_message',
    core.serialization.string().optional(),
  ),
  textContents: core.serialization.property(
    'text_contents',
    core.serialization.lazy(() => widgetTextContents).optional(),
  ),
  termsText: core.serialization.property('terms_text', core.serialization.string().optional()),
  termsHtml: core.serialization.property('terms_html', core.serialization.string().optional()),
  termsKey: core.serialization.property('terms_key', core.serialization.string().optional()),
});
export const widgetLanguagePresetResponseResponse = widgetLanguagePresetResponse_3;
export const widgetLanguagePresetResponseRequest = widgetLanguagePresetResponse_3;
