import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEndNodeModelOutputRequest,
  workflowEndNodeModelOutputResponse,
} from '../../api/types/WorkflowEndNodeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowEndNodeModelOutputType } from './WorkflowEndNodeModelOutputType';
import type { WorkflowEndNodeOutcome } from './WorkflowEndNodeOutcome';

export const WorkflowEndNodeModelOutput: core.serialization.Schema<
  WorkflowEndNodeModelOutput.Raw,
  ElevenLabs.WorkflowEndNodeModelOutput
> = workflowEndNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowEndNodeModelOutput.Raw,
  ElevenLabs.WorkflowEndNodeModelOutput
>;

export declare namespace WorkflowEndNodeModelOutput {
  export interface Raw {
    type: WorkflowEndNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    outcome: WorkflowEndNodeOutcome.Raw;
  }
}
