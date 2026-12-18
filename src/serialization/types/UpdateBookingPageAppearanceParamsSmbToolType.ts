import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateBookingPageAppearanceParamsSmbToolType } from '../../api/types/UpdateBookingPageAppearanceParamsSmbToolType';

export const UpdateBookingPageAppearanceParamsSmbToolType: core.serialization.Schema<
  UpdateBookingPageAppearanceParamsSmbToolType.Raw,
  ElevenLabs.UpdateBookingPageAppearanceParamsSmbToolType
> = updateBookingPageAppearanceParamsSmbToolType;

export declare namespace UpdateBookingPageAppearanceParamsSmbToolType {
  export type Raw = 'update_booking_page_appearance';
}
