import * as core from '../../core';
import { CloseConnectionText, closeConnectionText } from './CloseConnectionText';

export interface CloseConnection {
  /** End the stream with an empty string. */
  text: CloseConnectionText;
}
/**
 * zurg schema for the CloseConnection model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const closeConnection: core.serialization.Schema<any, CloseConnection> =
  core.serialization.object({
    text: core.serialization.lazy(() => closeConnectionText),
  });
export const closeConnectionResponse = closeConnection;
export const closeConnectionRequest = closeConnection;
