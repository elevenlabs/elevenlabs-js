import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateStateToolErrorModelInputRequest,
  updateStateToolErrorModelInputResponse,
} from '../../api/types/UpdateStateToolErrorModelInput';
import type { UpdateStateToolErrorModelInputStatus } from './UpdateStateToolErrorModelInputStatus';

export const UpdateStateToolErrorModelInput: core.serialization.Schema<
  UpdateStateToolErrorModelInput.Raw,
  ElevenLabs.UpdateStateToolErrorModelInput
> = updateStateToolErrorModelInputResponse;

export declare namespace UpdateStateToolErrorModelInput {
  export interface Raw {
    status?: UpdateStateToolErrorModelInputStatus.Raw | null;
    error: string;
  }
}
