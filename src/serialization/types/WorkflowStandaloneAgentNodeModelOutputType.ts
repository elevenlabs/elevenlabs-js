import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowStandaloneAgentNodeModelOutputType } from '../../api/types/WorkflowStandaloneAgentNodeModelOutputType';

export const WorkflowStandaloneAgentNodeModelOutputType: core.serialization.Schema<
  WorkflowStandaloneAgentNodeModelOutputType.Raw,
  ElevenLabs.WorkflowStandaloneAgentNodeModelOutputType
> = workflowStandaloneAgentNodeModelOutputType;

export declare namespace WorkflowStandaloneAgentNodeModelOutputType {
  export type Raw = 'standalone_agent';
}
