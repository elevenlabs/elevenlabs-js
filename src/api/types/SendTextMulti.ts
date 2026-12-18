import * as core from '../../core';

export interface SendTextMulti {
  text: string;
  contextId?: string;
  flush?: boolean;
}
/**
 * zurg schema for the SendTextMulti model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sendTextMulti: core.serialization.Schema<any, SendTextMulti> =
  core.serialization.object({
    text: core.serialization.string(),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
    flush: core.serialization.boolean().optional(),
  });
export const sendTextMultiResponse = sendTextMulti;
export const sendTextMultiRequest = sendTextMulti;
