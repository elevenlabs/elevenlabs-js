import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStartProcedureNodeModelOutputRequest,
  workflowStartProcedureNodeModelOutputResponse,
} from '../../api/types/WorkflowStartProcedureNodeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowStartProcedureNodeModelOutputType } from './WorkflowStartProcedureNodeModelOutputType';

export const WorkflowStartProcedureNodeModelOutput: core.serialization.Schema<
  WorkflowStartProcedureNodeModelOutput.Raw,
  ElevenLabs.WorkflowStartProcedureNodeModelOutput
> = workflowStartProcedureNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowStartProcedureNodeModelOutput.Raw,
  ElevenLabs.WorkflowStartProcedureNodeModelOutput
>;

export declare namespace WorkflowStartProcedureNodeModelOutput {
  export interface Raw {
    type: WorkflowStartProcedureNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    procedure_id: string;
  }
}
