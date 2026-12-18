import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolLocatorRequest,
  workflowToolLocatorResponse,
} from '../../api/types/WorkflowToolLocator';
import type { WorkflowToolLocatorSchemaOverridesValue } from './WorkflowToolLocatorSchemaOverridesValue';

export const WorkflowToolLocator: core.serialization.Schema<
  WorkflowToolLocator.Raw,
  ElevenLabs.WorkflowToolLocator
> = workflowToolLocatorResponse;

export declare namespace WorkflowToolLocator {
  export interface Raw {
    tool_id: string;
    schema_overrides?: Record<string, WorkflowToolLocatorSchemaOverridesValue.Raw> | null;
  }
}
