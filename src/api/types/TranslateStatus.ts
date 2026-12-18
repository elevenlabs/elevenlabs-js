import * as core from '../../core';
import {
  TranslateStatusMessageType,
  translateStatusMessageType,
} from './TranslateStatusMessageType';

export interface TranslateStatus {
  messageType: 'status';
  status: string;
}
/**
 * zurg schema for the TranslateStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateStatus: core.serialization.Schema<any, TranslateStatus> =
  core.serialization.object({
    status: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, TranslateStatus>;
export const translateStatusResponse = translateStatus;
export const translateStatusRequest = translateStatus;
