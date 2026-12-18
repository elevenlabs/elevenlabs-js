import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateBookingPageAppearanceParamsRequest,
  updateBookingPageAppearanceParamsResponse,
} from '../../api/types/UpdateBookingPageAppearanceParams';
import type { UpdateBookingPageAppearanceParamsSmbToolType } from './UpdateBookingPageAppearanceParamsSmbToolType';

export const UpdateBookingPageAppearanceParams: core.serialization.Schema<
  UpdateBookingPageAppearanceParams.Raw,
  ElevenLabs.UpdateBookingPageAppearanceParams
> = updateBookingPageAppearanceParamsResponse;

export declare namespace UpdateBookingPageAppearanceParams {
  export interface Raw {
    smb_tool_type?: UpdateBookingPageAppearanceParamsSmbToolType.Raw | null;
  }
}
