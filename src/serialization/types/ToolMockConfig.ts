import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolMockConfigRequest, toolMockConfigResponse } from '../../api/types/ToolMockConfig';

export const ToolMockConfig: core.serialization.Schema<
  ToolMockConfig.Raw,
  ElevenLabs.ToolMockConfig
> = toolMockConfigResponse;

export declare namespace ToolMockConfig {
  export interface Raw {
    default_return_value?: string | null;
    default_is_error?: boolean | null;
  }
}
