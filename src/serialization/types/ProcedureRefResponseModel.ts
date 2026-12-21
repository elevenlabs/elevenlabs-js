import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureRefResponseModelRequest,
  procedureRefResponseModelResponse,
} from '../../api/types/ProcedureRefResponseModel';
import type { ProcedureType } from './ProcedureType';
import type { ProcedureVisibilityOutput } from './ProcedureVisibilityOutput';

export const ProcedureRefResponseModel: core.serialization.Schema<
  ProcedureRefResponseModel.Raw,
  ElevenLabs.ProcedureRefResponseModel
> = procedureRefResponseModelResponse;

export declare namespace ProcedureRefResponseModel {
  export interface Raw {
    procedure_id: string;
    version_id?: string | null;
    name?: string | null;
    type: ProcedureType.Raw;
    trigger?: string | null;
    referenced_tool_ids?: string[] | null;
    referenced_kb_ids?: string[] | null;
    referenced_procedure_ids?: string[] | null;
    referenced_dynamic_variables?: string[] | null;
    written_dynamic_variables?: string[] | null;
    folder_parent_id?: string | null;
    visibility?: ProcedureVisibilityOutput.Raw | null;
  }
}
