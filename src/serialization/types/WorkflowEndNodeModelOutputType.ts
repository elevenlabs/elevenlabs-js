import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowEndNodeModelOutputType } from '../../api/types/WorkflowEndNodeModelOutputType';

export const WorkflowEndNodeModelOutputType: core.serialization.Schema<
  WorkflowEndNodeModelOutputType.Raw,
  ElevenLabs.WorkflowEndNodeModelOutputType
> = workflowEndNodeModelOutputType;

export declare namespace WorkflowEndNodeModelOutputType {
  export type Raw = 'end';
}
