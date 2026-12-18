import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  startProcedureToolResultSuccessModelRequest,
  startProcedureToolResultSuccessModelResponse,
} from '../../api/types/StartProcedureToolResultSuccessModel';
import type { StartProcedureToolResultSuccessModelStatus } from './StartProcedureToolResultSuccessModelStatus';

export const StartProcedureToolResultSuccessModel: core.serialization.Schema<
  StartProcedureToolResultSuccessModel.Raw,
  ElevenLabs.StartProcedureToolResultSuccessModel
> = startProcedureToolResultSuccessModelResponse;

export declare namespace StartProcedureToolResultSuccessModel {
  export interface Raw {
    status?: StartProcedureToolResultSuccessModelStatus.Raw | null;
    procedure_id: string;
    procedure_name: string;
    procedure_entry_workflow_node?: string | null;
    procedure_return_workflow_node?: string | null;
    message?: string | null;
  }
}
