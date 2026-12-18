import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolNodeModelInputRequest,
  workflowToolNodeModelInputResponse,
} from '../../api/types/WorkflowToolNodeModelInput';
import type { PositionInput } from './PositionInput';
import type { WorkflowToolLocator } from './WorkflowToolLocator';

export const WorkflowToolNodeModelInput: core.serialization.Schema<
  WorkflowToolNodeModelInput.Raw,
  ElevenLabs.WorkflowToolNodeModelInput
> = workflowToolNodeModelInputResponse;

export declare namespace WorkflowToolNodeModelInput {
  export interface Raw {
    label?: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    tools?: WorkflowToolLocator.Raw[] | null;
  }
}
