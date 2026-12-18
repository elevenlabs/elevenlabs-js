import * as core from '../../core';

export const SetBookingSlugParamsSmbToolType = {
  SetBookingSlug: 'set_booking_slug',
} as const;

export type SetBookingSlugParamsSmbToolType =
  (typeof SetBookingSlugParamsSmbToolType)[keyof typeof SetBookingSlugParamsSmbToolType];

export const setBookingSlugParamsSmbToolType: core.serialization.Schema<
  any,
  SetBookingSlugParamsSmbToolType
> = core.serialization.stringLiteral('set_booking_slug');
