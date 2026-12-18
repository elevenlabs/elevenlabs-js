import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowUpdateStateNodeModelInputRequest,
  workflowUpdateStateNodeModelInputResponse,
} from '../../api/types/WorkflowUpdateStateNodeModelInput';
import type { PositionInput } from './PositionInput';
import type { WorkflowStateUpdateInput } from './WorkflowStateUpdateInput';

export const WorkflowUpdateStateNodeModelInput: core.serialization.Schema<
  WorkflowUpdateStateNodeModelInput.Raw,
  ElevenLabs.WorkflowUpdateStateNodeModelInput
> = workflowUpdateStateNodeModelInputResponse;

export declare namespace WorkflowUpdateStateNodeModelInput {
  export interface Raw {
    label: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    updates: WorkflowStateUpdateInput.Raw[];
  }
}
