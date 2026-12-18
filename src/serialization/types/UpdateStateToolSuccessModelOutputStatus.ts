import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStateToolSuccessModelOutputStatus } from '../../api/types/UpdateStateToolSuccessModelOutputStatus';

export const UpdateStateToolSuccessModelOutputStatus: core.serialization.Schema<
  UpdateStateToolSuccessModelOutputStatus.Raw,
  ElevenLabs.UpdateStateToolSuccessModelOutputStatus
> = updateStateToolSuccessModelOutputStatus;

export declare namespace UpdateStateToolSuccessModelOutputStatus {
  export type Raw = 'success';
}
