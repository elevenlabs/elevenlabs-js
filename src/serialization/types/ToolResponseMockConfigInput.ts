import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toolResponseMockConfigInputRequest,
  toolResponseMockConfigInputResponse,
} from '../../api/types/ToolResponseMockConfigInput';
import type { UnitTestToolCallParameter } from './UnitTestToolCallParameter';

export const ToolResponseMockConfigInput: core.serialization.Schema<
  ToolResponseMockConfigInput.Raw,
  ElevenLabs.ToolResponseMockConfigInput
> = toolResponseMockConfigInputResponse;

export declare namespace ToolResponseMockConfigInput {
  export interface Raw {
    parameter_conditions?: UnitTestToolCallParameter.Raw[] | null;
    mock_result: string;
    is_error?: boolean | null;
  }
}
