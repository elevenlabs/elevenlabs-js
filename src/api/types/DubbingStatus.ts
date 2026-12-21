import * as core from '../../core';
import { DubbingStatusMessageType, dubbingStatusMessageType } from './DubbingStatusMessageType';
import { DubbingStatusStatus, dubbingStatusStatus } from './DubbingStatusStatus';

export interface DubbingStatus {
  messageType: 'status';
  status: DubbingStatusStatus;
}
/**
 * zurg schema for the DubbingStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingStatus: core.serialization.Schema<any, DubbingStatus> =
  core.serialization.object({
    status: core.serialization.lazy(() => dubbingStatusStatus),
  }) as unknown as core.serialization.Schema<any, DubbingStatus>;
export const dubbingStatusResponse = dubbingStatus;
export const dubbingStatusRequest = dubbingStatus;
