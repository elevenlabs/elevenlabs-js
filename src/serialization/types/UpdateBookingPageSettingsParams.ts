import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateBookingPageSettingsParamsRequest,
  updateBookingPageSettingsParamsResponse,
} from '../../api/types/UpdateBookingPageSettingsParams';
import type { UpdateBookingPageSettingsParamsSmbToolType } from './UpdateBookingPageSettingsParamsSmbToolType';

export const UpdateBookingPageSettingsParams: core.serialization.Schema<
  UpdateBookingPageSettingsParams.Raw,
  ElevenLabs.UpdateBookingPageSettingsParams
> = updateBookingPageSettingsParamsResponse;

export declare namespace UpdateBookingPageSettingsParams {
  export interface Raw {
    smb_tool_type?: UpdateBookingPageSettingsParamsSmbToolType.Raw | null;
  }
}
