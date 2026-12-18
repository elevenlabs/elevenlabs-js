import * as core from '../../core';

export interface CloseSocket {
  closeSocket?: boolean;
}
/**
 * zurg schema for the CloseSocket model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const closeSocket: core.serialization.Schema<any, CloseSocket> = core.serialization.object({
  closeSocket: core.serialization.property('close_socket', core.serialization.boolean().optional()),
});
export const closeSocketResponse = closeSocket;
export const closeSocketRequest = closeSocket;
