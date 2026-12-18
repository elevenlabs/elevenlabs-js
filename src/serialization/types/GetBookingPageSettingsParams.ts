import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getBookingPageSettingsParamsRequest,
  getBookingPageSettingsParamsResponse,
} from '../../api/types/GetBookingPageSettingsParams';
import type { GetBookingPageSettingsParamsSmbToolType } from './GetBookingPageSettingsParamsSmbToolType';

export const GetBookingPageSettingsParams: core.serialization.Schema<
  GetBookingPageSettingsParams.Raw,
  ElevenLabs.GetBookingPageSettingsParams
> = getBookingPageSettingsParamsResponse;

export declare namespace GetBookingPageSettingsParams {
  export interface Raw {
    smb_tool_type?: GetBookingPageSettingsParamsSmbToolType.Raw | null;
  }
}
