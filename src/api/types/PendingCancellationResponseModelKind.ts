import * as core from '../../core';

export const PendingCancellationResponseModelKind = {
  Cancellation: 'cancellation',
} as const;

export type PendingCancellationResponseModelKind =
  (typeof PendingCancellationResponseModelKind)[keyof typeof PendingCancellationResponseModelKind];

export const pendingCancellationResponseModelKind: core.serialization.Schema<
  any,
  PendingCancellationResponseModelKind
> = core.serialization.stringLiteral('cancellation');
