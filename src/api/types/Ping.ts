import * as core from '../../core';
import { PingType, pingType } from './PingType';

export interface Ping {
  type: 'ping';
}
/**
 * zurg schema for the Ping model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ping: core.serialization.Schema<any, Ping> = core.serialization.object(
  {},
) as unknown as core.serialization.Schema<any, Ping>;
export const pingResponse = ping;
export const pingRequest = ping;
