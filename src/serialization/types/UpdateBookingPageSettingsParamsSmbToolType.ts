import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateBookingPageSettingsParamsSmbToolType } from '../../api/types/UpdateBookingPageSettingsParamsSmbToolType';

export const UpdateBookingPageSettingsParamsSmbToolType: core.serialization.Schema<
  UpdateBookingPageSettingsParamsSmbToolType.Raw,
  ElevenLabs.UpdateBookingPageSettingsParamsSmbToolType
> = updateBookingPageSettingsParamsSmbToolType;

export declare namespace UpdateBookingPageSettingsParamsSmbToolType {
  export type Raw = 'update_booking_page_settings';
}
