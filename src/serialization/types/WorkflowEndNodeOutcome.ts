import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowEndNodeOutcome } from '../../api/types/WorkflowEndNodeOutcome';

export const WorkflowEndNodeOutcome: core.serialization.Schema<
  WorkflowEndNodeOutcome.Raw,
  ElevenLabs.WorkflowEndNodeOutcome
> = workflowEndNodeOutcome;

export declare namespace WorkflowEndNodeOutcome {
  export type Raw = 'success' | 'failure';
}
