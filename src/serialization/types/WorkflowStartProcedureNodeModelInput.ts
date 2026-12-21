import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStartProcedureNodeModelInputRequest,
  workflowStartProcedureNodeModelInputResponse,
} from '../../api/types/WorkflowStartProcedureNodeModelInput';
import type { PositionInput } from './PositionInput';

export const WorkflowStartProcedureNodeModelInput: core.serialization.Schema<
  WorkflowStartProcedureNodeModelInput.Raw,
  ElevenLabs.WorkflowStartProcedureNodeModelInput
> = workflowStartProcedureNodeModelInputResponse;

export declare namespace WorkflowStartProcedureNodeModelInput {
  export interface Raw {
    label?: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    procedure_id: string;
  }
}
