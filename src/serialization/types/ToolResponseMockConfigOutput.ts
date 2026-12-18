import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolResponseMockConfigOutputRequest,
  toolResponseMockConfigOutputResponse,
} from '../../api/types/ToolResponseMockConfigOutput';
import type { UnitTestToolCallParameter } from './UnitTestToolCallParameter';

export const ToolResponseMockConfigOutput: core.serialization.Schema<
  ToolResponseMockConfigOutput.Raw,
  ElevenLabs.ToolResponseMockConfigOutput
> = toolResponseMockConfigOutputResponse;

export declare namespace ToolResponseMockConfigOutput {
  export interface Raw {
    parameter_conditions?: UnitTestToolCallParameter.Raw[] | null;
    mock_result: string;
    is_error?: boolean | null;
  }
}
