import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowStartProcedureNodeModelOutputType } from '../../api/types/WorkflowStartProcedureNodeModelOutputType';

export const WorkflowStartProcedureNodeModelOutputType: core.serialization.Schema<
  WorkflowStartProcedureNodeModelOutputType.Raw,
  ElevenLabs.WorkflowStartProcedureNodeModelOutputType
> = workflowStartProcedureNodeModelOutputType;

export declare namespace WorkflowStartProcedureNodeModelOutputType {
  export type Raw = 'start_procedure';
}
