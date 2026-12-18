import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStateToolSuccessModelInputStatus } from '../../api/types/UpdateStateToolSuccessModelInputStatus';

export const UpdateStateToolSuccessModelInputStatus: core.serialization.Schema<
  UpdateStateToolSuccessModelInputStatus.Raw,
  ElevenLabs.UpdateStateToolSuccessModelInputStatus
> = updateStateToolSuccessModelInputStatus;

export declare namespace UpdateStateToolSuccessModelInputStatus {
  export type Raw = 'success';
}
