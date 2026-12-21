import * as core from '../../core';
import {
  PendingCancellationResponseModelKind,
  pendingCancellationResponseModelKind,
} from './PendingCancellationResponseModelKind';

export interface PendingCancellationResponseModel {
  kind?: 'cancellation';
  /** The timestamp of the cancellation. */
  timestampSeconds: number;
}
/**
 * zurg schema for the PendingCancellationResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pendingCancellationResponseModel: core.serialization.Schema<
  any,
  PendingCancellationResponseModel
> = core.serialization.object({
  timestampSeconds: core.serialization.property('timestamp_seconds', core.serialization.number()),
}) as unknown as core.serialization.Schema<any, PendingCancellationResponseModel>;
export const pendingCancellationResponseModelResponse = pendingCancellationResponseModel;
export const pendingCancellationResponseModelRequest = pendingCancellationResponseModel;
