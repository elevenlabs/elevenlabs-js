import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createProcedureResponseModelRequest,
  createProcedureResponseModelResponse,
} from '../../api/types/CreateProcedureResponseModel';

export const CreateProcedureResponseModel: core.serialization.Schema<
  CreateProcedureResponseModel.Raw,
  ElevenLabs.CreateProcedureResponseModel
> = createProcedureResponseModelResponse;

export declare namespace CreateProcedureResponseModel {
  export interface Raw {
    procedure_id: string;
  }
}
