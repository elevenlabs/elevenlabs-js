import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureAtVersionResponseModelRequest,
  procedureAtVersionResponseModelResponse,
} from '../../api/types/ProcedureAtVersionResponseModel';
import type { ProcedureType } from './ProcedureType';
import type { ProcedureVisibilityOutput } from './ProcedureVisibilityOutput';

export const ProcedureAtVersionResponseModel: core.serialization.Schema<
  ProcedureAtVersionResponseModel.Raw,
  ElevenLabs.ProcedureAtVersionResponseModel
> = procedureAtVersionResponseModelResponse;

export declare namespace ProcedureAtVersionResponseModel {
  export interface Raw {
    procedure_id: string;
    version_id?: string | null;
    name: string;
    content: string;
    type: ProcedureType.Raw;
    trigger?: string | null;
    folder_parent_id?: string | null;
    visibility?: ProcedureVisibilityOutput.Raw | null;
  }
}
