import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateStateToolSuccessModelOutputRequest,
  updateStateToolSuccessModelOutputResponse,
} from '../../api/types/UpdateStateToolSuccessModelOutput';
import type { UpdateStateToolSuccessModelOutputResultType } from './UpdateStateToolSuccessModelOutputResultType';
import type { UpdateStateToolSuccessModelOutputStatus } from './UpdateStateToolSuccessModelOutputStatus';

export const UpdateStateToolSuccessModelOutput: core.serialization.Schema<
  UpdateStateToolSuccessModelOutput.Raw,
  ElevenLabs.UpdateStateToolSuccessModelOutput
> = updateStateToolSuccessModelOutputResponse as unknown as core.serialization.Schema<
  UpdateStateToolSuccessModelOutput.Raw,
  ElevenLabs.UpdateStateToolSuccessModelOutput
>;

export declare namespace UpdateStateToolSuccessModelOutput {
  export interface Raw {
    result_type: UpdateStateToolSuccessModelOutputResultType.Raw;
    status: UpdateStateToolSuccessModelOutputStatus.Raw;
    updates: Record<string, unknown>;
  }
}
