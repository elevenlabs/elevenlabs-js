import * as core from '../../core';

export const GetBookingPageSettingsParamsSmbToolType = {
  GetBookingPageSettings: 'get_booking_page_settings',
} as const;

export type GetBookingPageSettingsParamsSmbToolType =
  (typeof GetBookingPageSettingsParamsSmbToolType)[keyof typeof GetBookingPageSettingsParamsSmbToolType];

export const getBookingPageSettingsParamsSmbToolType: core.serialization.Schema<
  any,
  GetBookingPageSettingsParamsSmbToolType
> = core.serialization.stringLiteral('get_booking_page_settings');
