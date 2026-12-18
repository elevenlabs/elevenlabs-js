import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getBookingSlugStatusParamsRequest,
  getBookingSlugStatusParamsResponse,
} from '../../api/types/GetBookingSlugStatusParams';
import type { GetBookingSlugStatusParamsSmbToolType } from './GetBookingSlugStatusParamsSmbToolType';

export const GetBookingSlugStatusParams: core.serialization.Schema<
  GetBookingSlugStatusParams.Raw,
  ElevenLabs.GetBookingSlugStatusParams
> = getBookingSlugStatusParamsResponse;

export declare namespace GetBookingSlugStatusParams {
  export interface Raw {
    smb_tool_type?: GetBookingSlugStatusParamsSmbToolType.Raw | null;
  }
}
