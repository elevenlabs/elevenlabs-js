import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  endProcedureToolResultSuccessModelRequest,
  endProcedureToolResultSuccessModelResponse,
} from '../../api/types/EndProcedureToolResultSuccessModel';
import type { EndProcedureCompletionBehavior } from './EndProcedureCompletionBehavior';
import type { EndProcedureToolResultSuccessModelStatus } from './EndProcedureToolResultSuccessModelStatus';

export const EndProcedureToolResultSuccessModel: core.serialization.Schema<
  EndProcedureToolResultSuccessModel.Raw,
  ElevenLabs.EndProcedureToolResultSuccessModel
> = endProcedureToolResultSuccessModelResponse;

export declare namespace EndProcedureToolResultSuccessModel {
  export interface Raw {
    status?: EndProcedureToolResultSuccessModelStatus.Raw | null;
    procedure_id: string;
    procedure_name: string;
    completion_behavior?: EndProcedureCompletionBehavior.Raw | null;
    message?: string | null;
  }
}
