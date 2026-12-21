import * as core from '../../core';

export const UpdateBookingPageSettingsParamsSmbToolType = {
  UpdateBookingPageSettings: 'update_booking_page_settings',
} as const;

export type UpdateBookingPageSettingsParamsSmbToolType =
  (typeof UpdateBookingPageSettingsParamsSmbToolType)[keyof typeof UpdateBookingPageSettingsParamsSmbToolType];

export const updateBookingPageSettingsParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateBookingPageSettingsParamsSmbToolType
> = core.serialization.stringLiteral('update_booking_page_settings');
