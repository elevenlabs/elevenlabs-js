import * as core from '../../core';

export const UpdateBookingPageAppearanceParamsSmbToolType = {
  UpdateBookingPageAppearance: 'update_booking_page_appearance',
} as const;

export type UpdateBookingPageAppearanceParamsSmbToolType =
  (typeof UpdateBookingPageAppearanceParamsSmbToolType)[keyof typeof UpdateBookingPageAppearanceParamsSmbToolType];

export const updateBookingPageAppearanceParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateBookingPageAppearanceParamsSmbToolType
> = core.serialization.stringLiteral('update_booking_page_appearance');
