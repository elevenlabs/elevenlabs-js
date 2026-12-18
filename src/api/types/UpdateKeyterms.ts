import * as core from '../../core';
import { UpdateKeytermsMessageType, updateKeytermsMessageType } from './UpdateKeytermsMessageType';

export interface UpdateKeyterms {
  messageType: UpdateKeytermsMessageType;
  keyterms: string[];
}
/**
 * zurg schema for the UpdateKeyterms model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateKeyterms: core.serialization.Schema<any, UpdateKeyterms> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => updateKeytermsMessageType),
    ),
    keyterms: core.serialization.list(core.serialization.string()),
  });
export const updateKeytermsResponse = updateKeyterms;
export const updateKeytermsRequest = updateKeyterms;
