import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pendingCancellationResponseModelKind } from '../../api/types/PendingCancellationResponseModelKind';

export const PendingCancellationResponseModelKind: core.serialization.Schema<
  PendingCancellationResponseModelKind.Raw,
  ElevenLabs.PendingCancellationResponseModelKind
> = pendingCancellationResponseModelKind;

export declare namespace PendingCancellationResponseModelKind {
  export type Raw = 'cancellation';
}
