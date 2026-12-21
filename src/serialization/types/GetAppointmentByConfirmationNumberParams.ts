import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAppointmentByConfirmationNumberParamsRequest,
  getAppointmentByConfirmationNumberParamsResponse,
} from '../../api/types/GetAppointmentByConfirmationNumberParams';
import type { GetAppointmentByConfirmationNumberParamsSmbToolType } from './GetAppointmentByConfirmationNumberParamsSmbToolType';

export const GetAppointmentByConfirmationNumberParams: core.serialization.Schema<
  GetAppointmentByConfirmationNumberParams.Raw,
  ElevenLabs.GetAppointmentByConfirmationNumberParams
> = getAppointmentByConfirmationNumberParamsResponse;

export declare namespace GetAppointmentByConfirmationNumberParams {
  export interface Raw {
    smb_tool_type?: GetAppointmentByConfirmationNumberParamsSmbToolType.Raw | null;
  }
}
