import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ownerGetClientAppointmentsParamsRequest,
  ownerGetClientAppointmentsParamsResponse,
} from '../../api/types/OwnerGetClientAppointmentsParams';
import type { OwnerGetClientAppointmentsParamsSmbToolType } from './OwnerGetClientAppointmentsParamsSmbToolType';

export const OwnerGetClientAppointmentsParams: core.serialization.Schema<
  OwnerGetClientAppointmentsParams.Raw,
  ElevenLabs.OwnerGetClientAppointmentsParams
> = ownerGetClientAppointmentsParamsResponse;

export declare namespace OwnerGetClientAppointmentsParams {
  export interface Raw {
    include_cancelled?: boolean | null;
    smb_tool_type?: OwnerGetClientAppointmentsParamsSmbToolType.Raw | null;
  }
}
