import * as core from '../../core';
import { WidgetTextContents, widgetTextContents } from './WidgetTextContents';
import {
  WidgetTextContentsTranslation,
  widgetTextContentsTranslation,
} from './WidgetTextContentsTranslation';
import { WidgetTermsTranslation, widgetTermsTranslation } from './WidgetTermsTranslation';

export interface WidgetLanguagePreset {
  /** The text contents for the selected language */
  textContents?: WidgetTextContents;
  /** The translation cache for the text contents */
  textContentsTranslation?: WidgetTextContentsTranslation;
  /** The text to display for terms and conditions in this language */
  termsText?: string;
  /** The HTML to display for terms and conditions in this language */
  termsHtml?: string;
  /** The key to display for terms and conditions in this language */
  termsKey?: string;
  /** The translation cache for the terms */
  termsTranslation?: WidgetTermsTranslation;
}
/**
 * zurg schema for the WidgetLanguagePreset model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const widgetLanguagePreset: core.serialization.Schema<any, WidgetLanguagePreset> =
  core.serialization.object({
    textContents: core.serialization.property(
      'text_contents',
      core.serialization.lazy(() => widgetTextContents).optional(),
    ),
    textContentsTranslation: core.serialization.property(
      'text_contents_translation',
      core.serialization.lazy(() => widgetTextContentsTranslation).optional(),
    ),
    termsText: core.serialization.property('terms_text', core.serialization.string().optional()),
    termsHtml: core.serialization.property('terms_html', core.serialization.string().optional()),
    termsKey: core.serialization.property('terms_key', core.serialization.string().optional()),
    termsTranslation: core.serialization.property(
      'terms_translation',
      core.serialization.lazy(() => widgetTermsTranslation).optional(),
    ),
  });
export const widgetLanguagePresetResponse = widgetLanguagePreset;
export const widgetLanguagePresetRequest = widgetLanguagePreset;
