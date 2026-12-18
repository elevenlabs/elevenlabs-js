import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowStartNodeModelOutputRequest,
  workflowStartNodeModelOutputResponse,
} from '../../api/types/WorkflowStartNodeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowStartNodeModelOutputType } from './WorkflowStartNodeModelOutputType';

export const WorkflowStartNodeModelOutput: core.serialization.Schema<
  WorkflowStartNodeModelOutput.Raw,
  ElevenLabs.WorkflowStartNodeModelOutput
> = workflowStartNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowStartNodeModelOutput.Raw,
  ElevenLabs.WorkflowStartNodeModelOutput
>;

export declare namespace WorkflowStartNodeModelOutput {
  export interface Raw {
    type: WorkflowStartNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
  }
}
