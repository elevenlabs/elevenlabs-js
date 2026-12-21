import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolsResponseModelRequest,
  toolsResponseModelResponse,
} from '../../api/types/ToolsResponseModel';
import type { ToolResponseModel } from './ToolResponseModel';

export const ToolsResponseModel: core.serialization.Schema<
  ToolsResponseModel.Raw,
  ElevenLabs.ToolsResponseModel
> = toolsResponseModelResponse;

export declare namespace ToolsResponseModel {
  export interface Raw {
    tools: ToolResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
