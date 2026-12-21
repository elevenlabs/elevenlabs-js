import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { startProcedureToolResultSuccessModelStatus } from '../../api/types/StartProcedureToolResultSuccessModelStatus';

export const StartProcedureToolResultSuccessModelStatus: core.serialization.Schema<
  StartProcedureToolResultSuccessModelStatus.Raw,
  ElevenLabs.StartProcedureToolResultSuccessModelStatus
> = startProcedureToolResultSuccessModelStatus;

export declare namespace StartProcedureToolResultSuccessModelStatus {
  export type Raw = 'success';
}
