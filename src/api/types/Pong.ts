import * as core from '../../core';
import { PongType, pongType } from './PongType';

export interface Pong {
  type: 'pong';
}
/**
 * zurg schema for the Pong model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pong: core.serialization.Schema<any, Pong> = core.serialization.object(
  {},
) as unknown as core.serialization.Schema<any, Pong>;
export const pongResponse = pong;
export const pongRequest = pong;
