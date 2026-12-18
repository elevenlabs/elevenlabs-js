import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  setBookingSlugParamsRequest,
  setBookingSlugParamsResponse,
} from '../../api/types/SetBookingSlugParams';
import type { SetBookingSlugParamsSmbToolType } from './SetBookingSlugParamsSmbToolType';

export const SetBookingSlugParams: core.serialization.Schema<
  SetBookingSlugParams.Raw,
  ElevenLabs.SetBookingSlugParams
> = setBookingSlugParamsResponse;

export declare namespace SetBookingSlugParams {
  export interface Raw {
    smb_tool_type?: SetBookingSlugParamsSmbToolType.Raw | null;
  }
}
