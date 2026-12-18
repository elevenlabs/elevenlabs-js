import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolNodeModelOutputRequest,
  workflowToolNodeModelOutputResponse,
} from '../../api/types/WorkflowToolNodeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { WorkflowToolLocator } from './WorkflowToolLocator';
import type { WorkflowToolNodeModelOutputType } from './WorkflowToolNodeModelOutputType';

export const WorkflowToolNodeModelOutput: core.serialization.Schema<
  WorkflowToolNodeModelOutput.Raw,
  ElevenLabs.WorkflowToolNodeModelOutput
> = workflowToolNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowToolNodeModelOutput.Raw,
  ElevenLabs.WorkflowToolNodeModelOutput
>;

export declare namespace WorkflowToolNodeModelOutput {
  export interface Raw {
    type: WorkflowToolNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    tools: WorkflowToolLocator.Raw[];
  }
}
