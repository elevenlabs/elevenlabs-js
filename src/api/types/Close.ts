import * as core from '../../core';
import { CloseType, closeType } from './CloseType';

export interface Close {
  type: 'close';
}
/**
 * zurg schema for the Close model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const close: core.serialization.Schema<any, Close> = core.serialization.object(
  {},
) as unknown as core.serialization.Schema<any, Close>;
export const closeResponse = close;
export const closeRequest = close;
