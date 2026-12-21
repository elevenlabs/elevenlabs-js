import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  vadConfigWorkflowOverrideRequest,
  vadConfigWorkflowOverrideResponse,
} from '../../api/types/VadConfigWorkflowOverride';

export const VadConfigWorkflowOverride: core.serialization.Schema<
  VadConfigWorkflowOverride.Raw,
  ElevenLabs.VadConfigWorkflowOverride
> = vadConfigWorkflowOverrideResponse;

export declare namespace VadConfigWorkflowOverride {
  export interface Raw {}
}
