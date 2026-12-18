import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateStateToolSuccessModelInputRequest,
  updateStateToolSuccessModelInputResponse,
} from '../../api/types/UpdateStateToolSuccessModelInput';
import type { UpdateStateToolSuccessModelInputStatus } from './UpdateStateToolSuccessModelInputStatus';

export const UpdateStateToolSuccessModelInput: core.serialization.Schema<
  UpdateStateToolSuccessModelInput.Raw,
  ElevenLabs.UpdateStateToolSuccessModelInput
> = updateStateToolSuccessModelInputResponse;

export declare namespace UpdateStateToolSuccessModelInput {
  export interface Raw {
    status?: UpdateStateToolSuccessModelInputStatus.Raw | null;
    updates?: Record<string, unknown> | null;
  }
}
