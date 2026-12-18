import * as core from '../../core';

/**
 * What the dashboard preview needs besides the copy, worked out as the send would.
 */
export interface WelcomeEmailPreview {
  brandValues: Record<string, string>;
  fromLine: string;
  productName: string;
  logoUrl?: string;
  brandColor: string;
  buttonTextColor: string;
}
/**
 * zurg schema for the WelcomeEmailPreview model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const welcomeEmailPreview: core.serialization.Schema<any, WelcomeEmailPreview> =
  core.serialization.object({
    brandValues: core.serialization.property(
      'brand_values',
      core.serialization.record(core.serialization.string(), core.serialization.string()),
    ),
    fromLine: core.serialization.property('from_line', core.serialization.string()),
    productName: core.serialization.property('product_name', core.serialization.string()),
    logoUrl: core.serialization.property('logo_url', core.serialization.string().optional()),
    brandColor: core.serialization.property('brand_color', core.serialization.string()),
    buttonTextColor: core.serialization.property('button_text_color', core.serialization.string()),
  });
export const welcomeEmailPreviewResponse = welcomeEmailPreview;
export const welcomeEmailPreviewRequest = welcomeEmailPreview;
