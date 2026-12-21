import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureDraftResponseModelRequest,
  procedureDraftResponseModelResponse,
} from '../../api/types/ProcedureDraftResponseModel';
import type { ProcedureType } from './ProcedureType';
import type { ProcedureVisibilityOutput } from './ProcedureVisibilityOutput';

export const ProcedureDraftResponseModel: core.serialization.Schema<
  ProcedureDraftResponseModel.Raw,
  ElevenLabs.ProcedureDraftResponseModel
> = procedureDraftResponseModelResponse;

export declare namespace ProcedureDraftResponseModel {
  export interface Raw {
    procedure_id: string;
    name: string;
    content: string;
    type: ProcedureType.Raw;
    trigger?: string | null;
    folder_parent_id?: string | null;
    visibility?: ProcedureVisibilityOutput.Raw | null;
  }
}
