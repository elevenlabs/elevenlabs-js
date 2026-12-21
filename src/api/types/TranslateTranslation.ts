import * as core from '../../core';
import {
  TranslateTranslationMessageType,
  translateTranslationMessageType,
} from './TranslateTranslationMessageType';

export interface TranslateTranslation {
  messageType: 'translation';
  text: string;
}
/**
 * zurg schema for the TranslateTranslation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateTranslation: core.serialization.Schema<any, TranslateTranslation> =
  core.serialization.object({
    text: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateTranslation>;
export const translateTranslationResponse = translateTranslation;
export const translateTranslationRequest = translateTranslation;
