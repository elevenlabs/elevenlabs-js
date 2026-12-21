import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowEndNodeModelInputRequest,
  workflowEndNodeModelInputResponse,
} from '../../api/types/WorkflowEndNodeModelInput';
import type { PositionInput } from './PositionInput';
import type { WorkflowEndNodeOutcome } from './WorkflowEndNodeOutcome';

export const WorkflowEndNodeModelInput: core.serialization.Schema<
  WorkflowEndNodeModelInput.Raw,
  ElevenLabs.WorkflowEndNodeModelInput
> = workflowEndNodeModelInputResponse;

export declare namespace WorkflowEndNodeModelInput {
  export interface Raw {
    label?: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    outcome?: WorkflowEndNodeOutcome.Raw | null;
  }
}
