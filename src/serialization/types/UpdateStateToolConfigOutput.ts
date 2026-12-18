import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateStateToolConfigOutputRequest,
  updateStateToolConfigOutputResponse,
} from '../../api/types/UpdateStateToolConfigOutput';
import type { StateUpdateOutput } from './StateUpdateOutput';
import type { UpdateStateToolConfigOutputSystemToolType } from './UpdateStateToolConfigOutputSystemToolType';

export const UpdateStateToolConfigOutput: core.serialization.Schema<
  UpdateStateToolConfigOutput.Raw,
  ElevenLabs.UpdateStateToolConfigOutput
> = updateStateToolConfigOutputResponse as unknown as core.serialization.Schema<
  UpdateStateToolConfigOutput.Raw,
  ElevenLabs.UpdateStateToolConfigOutput
>;

export declare namespace UpdateStateToolConfigOutput {
  export interface Raw {
    system_tool_type: UpdateStateToolConfigOutputSystemToolType.Raw;
    updates: StateUpdateOutput.Raw[];
  }
}
