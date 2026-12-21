import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  startProcedureToolResultErrorModelRequest,
  startProcedureToolResultErrorModelResponse,
} from '../../api/types/StartProcedureToolResultErrorModel';
import type { StartProcedureToolErrorStatus } from './StartProcedureToolErrorStatus';

export const StartProcedureToolResultErrorModel: core.serialization.Schema<
  StartProcedureToolResultErrorModel.Raw,
  ElevenLabs.StartProcedureToolResultErrorModel
> = startProcedureToolResultErrorModelResponse;

export declare namespace StartProcedureToolResultErrorModel {
  export interface Raw {
    status: StartProcedureToolErrorStatus.Raw;
    procedure_id?: string | null;
    message: string;
  }
}
