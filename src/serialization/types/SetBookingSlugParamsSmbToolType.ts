import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { setBookingSlugParamsSmbToolType } from '../../api/types/SetBookingSlugParamsSmbToolType';

export const SetBookingSlugParamsSmbToolType: core.serialization.Schema<
  SetBookingSlugParamsSmbToolType.Raw,
  ElevenLabs.SetBookingSlugParamsSmbToolType
> = setBookingSlugParamsSmbToolType;

export declare namespace SetBookingSlugParamsSmbToolType {
  export type Raw = 'set_booking_slug';
}
