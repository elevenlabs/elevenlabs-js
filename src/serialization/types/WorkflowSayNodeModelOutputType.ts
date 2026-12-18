import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowSayNodeModelOutputType } from '../../api/types/WorkflowSayNodeModelOutputType';

export const WorkflowSayNodeModelOutputType: core.serialization.Schema<
  WorkflowSayNodeModelOutputType.Raw,
  ElevenLabs.WorkflowSayNodeModelOutputType
> = workflowSayNodeModelOutputType;

export declare namespace WorkflowSayNodeModelOutputType {
  export type Raw = 'say';
}
