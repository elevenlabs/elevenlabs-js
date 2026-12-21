import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getBookingSlugStatusParamsSmbToolType } from '../../api/types/GetBookingSlugStatusParamsSmbToolType';

export const GetBookingSlugStatusParamsSmbToolType: core.serialization.Schema<
  GetBookingSlugStatusParamsSmbToolType.Raw,
  ElevenLabs.GetBookingSlugStatusParamsSmbToolType
> = getBookingSlugStatusParamsSmbToolType;

export declare namespace GetBookingSlugStatusParamsSmbToolType {
  export type Raw = 'get_booking_slug_status';
}
