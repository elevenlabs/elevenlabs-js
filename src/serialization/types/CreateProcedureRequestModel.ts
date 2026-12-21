import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createProcedureRequestModelRequest,
  createProcedureRequestModelResponse,
} from '../../api/types/CreateProcedureRequestModel';
import type { ProcedureType } from './ProcedureType';
import type { ProcedureVisibilityInput } from './ProcedureVisibilityInput';

export const CreateProcedureRequestModel: core.serialization.Schema<
  CreateProcedureRequestModel.Raw,
  ElevenLabs.CreateProcedureRequestModel
> = createProcedureRequestModelResponse;

export declare namespace CreateProcedureRequestModel {
  export interface Raw {
    name?: string | null;
    content?: string | null;
    type?: ProcedureType.Raw | null;
    trigger?: string | null;
    folder_parent_id?: string | null;
    visibility?: ProcedureVisibilityInput.Raw | null;
  }
}
