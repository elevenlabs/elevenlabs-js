import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateProcedureVisibilityRequestModelRequest,
  updateProcedureVisibilityRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/procedures/types/UpdateProcedureVisibilityRequestModel';
import type { ProcedureVisibilityInput } from '../../../../../types/ProcedureVisibilityInput';

export const UpdateProcedureVisibilityRequestModel: core.serialization.Schema<
  UpdateProcedureVisibilityRequestModel.Raw,
  ElevenLabs.agents.procedures.UpdateProcedureVisibilityRequestModel
> = updateProcedureVisibilityRequestModelResponse;

export declare namespace UpdateProcedureVisibilityRequestModel {
  export interface Raw {
    visibility: ProcedureVisibilityInput.Raw | null;
  }
}
