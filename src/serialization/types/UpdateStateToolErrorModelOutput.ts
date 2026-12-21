import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateStateToolErrorModelOutputRequest,
  updateStateToolErrorModelOutputResponse,
} from '../../api/types/UpdateStateToolErrorModelOutput';
import type { UpdateStateToolErrorModelOutputResultType } from './UpdateStateToolErrorModelOutputResultType';
import type { UpdateStateToolErrorModelOutputStatus } from './UpdateStateToolErrorModelOutputStatus';

export const UpdateStateToolErrorModelOutput: core.serialization.Schema<
  UpdateStateToolErrorModelOutput.Raw,
  ElevenLabs.UpdateStateToolErrorModelOutput
> = updateStateToolErrorModelOutputResponse as unknown as core.serialization.Schema<
  UpdateStateToolErrorModelOutput.Raw,
  ElevenLabs.UpdateStateToolErrorModelOutput
>;

export declare namespace UpdateStateToolErrorModelOutput {
  export interface Raw {
    result_type: UpdateStateToolErrorModelOutputResultType.Raw;
    status: UpdateStateToolErrorModelOutputStatus.Raw;
    error: string;
  }
}
