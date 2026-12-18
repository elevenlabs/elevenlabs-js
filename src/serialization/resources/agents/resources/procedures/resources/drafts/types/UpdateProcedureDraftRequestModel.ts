import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  updateProcedureDraftRequestModelRequest,
  updateProcedureDraftRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/procedures/resources/drafts/types/UpdateProcedureDraftRequestModel';
import type { ProcedureType } from '../../../../../../../types/ProcedureType';

export const UpdateProcedureDraftRequestModel: core.serialization.Schema<
  UpdateProcedureDraftRequestModel.Raw,
  ElevenLabs.agents.procedures.drafts.UpdateProcedureDraftRequestModel
> = updateProcedureDraftRequestModelResponse;

export declare namespace UpdateProcedureDraftRequestModel {
  export interface Raw {
    name: string;
    content: string;
    type: ProcedureType.Raw;
    trigger?: string | null;
  }
}
