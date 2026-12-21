import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getToolExecutionsPageResponseModelRequest,
  getToolExecutionsPageResponseModelResponse,
} from '../../api/types/GetToolExecutionsPageResponseModel';
import type { ToolExecutionResponseModel } from './ToolExecutionResponseModel';

export const GetToolExecutionsPageResponseModel: core.serialization.Schema<
  GetToolExecutionsPageResponseModel.Raw,
  ElevenLabs.GetToolExecutionsPageResponseModel
> = getToolExecutionsPageResponseModelResponse;

export declare namespace GetToolExecutionsPageResponseModel {
  export interface Raw {
    executions: ToolExecutionResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
