import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  endProcedureToolResultErrorModelRequest,
  endProcedureToolResultErrorModelResponse,
} from '../../api/types/EndProcedureToolResultErrorModel';
import type { EndProcedureToolErrorStatus } from './EndProcedureToolErrorStatus';

export const EndProcedureToolResultErrorModel: core.serialization.Schema<
  EndProcedureToolResultErrorModel.Raw,
  ElevenLabs.EndProcedureToolResultErrorModel
> = endProcedureToolResultErrorModelResponse;

export declare namespace EndProcedureToolResultErrorModel {
  export interface Raw {
    status: EndProcedureToolErrorStatus.Raw;
    procedure_id?: string | null;
    message: string;
  }
}
