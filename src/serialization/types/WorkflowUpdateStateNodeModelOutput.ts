import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowUpdateStateNodeModelOutputRequest,
  workflowUpdateStateNodeModelOutputResponse,
} from '../../api/types/WorkflowUpdateStateNodeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowStateUpdateOutput } from './WorkflowStateUpdateOutput';
import type { WorkflowUpdateStateNodeModelOutputType } from './WorkflowUpdateStateNodeModelOutputType';

export const WorkflowUpdateStateNodeModelOutput: core.serialization.Schema<
  WorkflowUpdateStateNodeModelOutput.Raw,
  ElevenLabs.WorkflowUpdateStateNodeModelOutput
> = workflowUpdateStateNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowUpdateStateNodeModelOutput.Raw,
  ElevenLabs.WorkflowUpdateStateNodeModelOutput
>;

export declare namespace WorkflowUpdateStateNodeModelOutput {
  export interface Raw {
    type: WorkflowUpdateStateNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    updates: WorkflowStateUpdateOutput.Raw[];
  }
}
