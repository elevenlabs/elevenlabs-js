import * as core from '../../core';
import {
  SubtitlingStatusMessageType,
  subtitlingStatusMessageType,
} from './SubtitlingStatusMessageType';

export interface SubtitlingStatus {
  messageType: 'status';
  status: string;
}
/**
 * zurg schema for the SubtitlingStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingStatus: core.serialization.Schema<any, SubtitlingStatus> =
  core.serialization.object({
    status: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, SubtitlingStatus>;
export const subtitlingStatusResponse = subtitlingStatus;
export const subtitlingStatusRequest = subtitlingStatus;
