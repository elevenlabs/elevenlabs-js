import * as core from '../../core';

export const GetBookingSlugStatusParamsSmbToolType = {
  GetBookingSlugStatus: 'get_booking_slug_status',
} as const;

export type GetBookingSlugStatusParamsSmbToolType =
  (typeof GetBookingSlugStatusParamsSmbToolType)[keyof typeof GetBookingSlugStatusParamsSmbToolType];

export const getBookingSlugStatusParamsSmbToolType: core.serialization.Schema<
  any,
  GetBookingSlugStatusParamsSmbToolType
> = core.serialization.stringLiteral('get_booking_slug_status');
