import * as core from '../../../../../../core';
import {
  ResellerEmailBrandingUpdateLanguage,
  resellerEmailBrandingUpdateLanguage,
} from './ResellerEmailBrandingUpdateLanguage';

/**
 * The email branding fields, each checked alone; the PUT merges them over the stored ones.
 */
export interface ResellerEmailBrandingUpdate {
  brandColor?: string;
  buttonTextColor?: string;
  language?: ResellerEmailBrandingUpdateLanguage;
}
/**
 * zurg schema for the ResellerEmailBrandingUpdate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerEmailBrandingUpdate: core.serialization.Schema<
  any,
  ResellerEmailBrandingUpdate
> = core.serialization.object({
  brandColor: core.serialization.property('brand_color', core.serialization.string().optional()),
  buttonTextColor: core.serialization.property(
    'button_text_color',
    core.serialization.string().optional(),
  ),
  language: core.serialization.lazy(() => resellerEmailBrandingUpdateLanguage).optional(),
});
export const resellerEmailBrandingUpdateResponse = resellerEmailBrandingUpdate;
export const resellerEmailBrandingUpdateRequest = resellerEmailBrandingUpdate;
