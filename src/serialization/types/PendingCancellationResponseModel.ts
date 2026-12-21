import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pendingCancellationResponseModelRequest,
  pendingCancellationResponseModelResponse,
} from '../../api/types/PendingCancellationResponseModel';
import type { PendingCancellationResponseModelKind } from './PendingCancellationResponseModelKind';

export const PendingCancellationResponseModel: core.serialization.Schema<
  PendingCancellationResponseModel.Raw,
  ElevenLabs.PendingCancellationResponseModel
> = pendingCancellationResponseModelResponse as unknown as core.serialization.Schema<
  PendingCancellationResponseModel.Raw,
  ElevenLabs.PendingCancellationResponseModel
>;

export declare namespace PendingCancellationResponseModel {
  export interface Raw {
    kind?: PendingCancellationResponseModelKind.Raw | null;
    timestamp_seconds: number;
  }
}
