import * as core from '../../core';
import { InitType, initType } from './InitType';

export interface Init {
  type: 'init';
  conversationId: string;
}
/**
 * zurg schema for the Init model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const init: core.serialization.Schema<any, Init> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, Init>;
export const initResponse = init;
export const initRequest = init;
