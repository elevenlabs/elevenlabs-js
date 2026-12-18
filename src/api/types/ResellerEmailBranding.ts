import * as core from '../../core';
import {
  ResellerEmailBrandingLanguage,
  resellerEmailBrandingLanguage,
} from './ResellerEmailBrandingLanguage';

/**
 * Per-reseller email settings. Not on the branding or experience requests: dedicated routes write it.
 */
export interface ResellerEmailBranding {
  brandColor?: string;
  buttonTextColor?: string;
  language?: ResellerEmailBrandingLanguage;
}
/**
 * zurg schema for the ResellerEmailBranding model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerEmailBranding: core.serialization.Schema<any, ResellerEmailBranding> =
  core.serialization.object({
    brandColor: core.serialization.property('brand_color', core.serialization.string().optional()),
    buttonTextColor: core.serialization.property(
      'button_text_color',
      core.serialization.string().optional(),
    ),
    language: core.serialization.lazy(() => resellerEmailBrandingLanguage).optional(),
  });
export const resellerEmailBrandingResponse = resellerEmailBranding;
export const resellerEmailBrandingRequest = resellerEmailBranding;
