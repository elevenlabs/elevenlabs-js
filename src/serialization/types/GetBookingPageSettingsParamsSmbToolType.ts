import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getBookingPageSettingsParamsSmbToolType } from '../../api/types/GetBookingPageSettingsParamsSmbToolType';

export const GetBookingPageSettingsParamsSmbToolType: core.serialization.Schema<
  GetBookingPageSettingsParamsSmbToolType.Raw,
  ElevenLabs.GetBookingPageSettingsParamsSmbToolType
> = getBookingPageSettingsParamsSmbToolType;

export declare namespace GetBookingPageSettingsParamsSmbToolType {
  export type Raw = 'get_booking_page_settings';
}
