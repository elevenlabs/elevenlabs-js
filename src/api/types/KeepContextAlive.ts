import * as core from '../../core';
import { KeepContextAliveText, keepContextAliveText } from './KeepContextAliveText';

export interface KeepContextAlive {
  /** An empty string. Ignored by the server but resets the inactivity timeout for the context. */
  text: KeepContextAliveText;
  contextId: string;
}
/**
 * zurg schema for the KeepContextAlive model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const keepContextAlive: core.serialization.Schema<any, KeepContextAlive> =
  core.serialization.object({
    text: core.serialization.lazy(() => keepContextAliveText),
    contextId: core.serialization.property('context_id', core.serialization.string()),
  });
export const keepContextAliveResponse = keepContextAlive;
export const keepContextAliveRequest = keepContextAlive;
