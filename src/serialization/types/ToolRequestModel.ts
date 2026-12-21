import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolRequestModelRequest,
  toolRequestModelResponse,
} from '../../api/types/ToolRequestModel';
import type { ToolRequestModelToolConfig } from './ToolRequestModelToolConfig';
import type { ToolResponseMockConfigInput } from './ToolResponseMockConfigInput';

export const ToolRequestModel: core.serialization.Schema<
  ToolRequestModel.Raw,
  ElevenLabs.ToolRequestModel
> = toolRequestModelResponse;

export declare namespace ToolRequestModel {
  export interface Raw {
    tool_config: ToolRequestModelToolConfig.Raw;
    response_mocks?: ToolResponseMockConfigInput.Raw[] | null;
  }
}
