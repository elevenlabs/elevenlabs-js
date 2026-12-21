import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStateToolErrorModelInputStatus } from '../../api/types/UpdateStateToolErrorModelInputStatus';

export const UpdateStateToolErrorModelInputStatus: core.serialization.Schema<
  UpdateStateToolErrorModelInputStatus.Raw,
  ElevenLabs.UpdateStateToolErrorModelInputStatus
> = updateStateToolErrorModelInputStatus;

export declare namespace UpdateStateToolErrorModelInputStatus {
  export type Raw = 'error';
}
