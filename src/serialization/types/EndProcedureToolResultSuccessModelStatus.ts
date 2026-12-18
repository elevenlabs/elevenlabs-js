import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { endProcedureToolResultSuccessModelStatus } from '../../api/types/EndProcedureToolResultSuccessModelStatus';

export const EndProcedureToolResultSuccessModelStatus: core.serialization.Schema<
  EndProcedureToolResultSuccessModelStatus.Raw,
  ElevenLabs.EndProcedureToolResultSuccessModelStatus
> = endProcedureToolResultSuccessModelStatus;

export declare namespace EndProcedureToolResultSuccessModelStatus {
  export type Raw = 'success';
}
