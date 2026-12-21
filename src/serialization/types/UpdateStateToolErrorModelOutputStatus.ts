import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStateToolErrorModelOutputStatus } from '../../api/types/UpdateStateToolErrorModelOutputStatus';

export const UpdateStateToolErrorModelOutputStatus: core.serialization.Schema<
  UpdateStateToolErrorModelOutputStatus.Raw,
  ElevenLabs.UpdateStateToolErrorModelOutputStatus
> = updateStateToolErrorModelOutputStatus;

export declare namespace UpdateStateToolErrorModelOutputStatus {
  export type Raw = 'error';
}
