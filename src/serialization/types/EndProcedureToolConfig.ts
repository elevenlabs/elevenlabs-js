import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  endProcedureToolConfigRequest,
  endProcedureToolConfigResponse,
} from '../../api/types/EndProcedureToolConfig';
import type { EndProcedureCompletionBehavior } from './EndProcedureCompletionBehavior';
import type { EndProcedureToolConfigProceduresValue } from './EndProcedureToolConfigProceduresValue';

export const EndProcedureToolConfig: core.serialization.Schema<
  EndProcedureToolConfig.Raw,
  ElevenLabs.EndProcedureToolConfig
> = endProcedureToolConfigResponse;

export declare namespace EndProcedureToolConfig {
  export interface Raw {
    procedures?: Record<string, EndProcedureToolConfigProceduresValue.Raw> | null;
    completion_behavior?: EndProcedureCompletionBehavior.Raw | null;
  }
}
