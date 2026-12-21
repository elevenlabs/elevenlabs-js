import * as core from '../../core';
import {
  OpenAiFunctionTool as _OpenAiFunctionTool,
  openAiFunctionTool,
} from './OpenAiFunctionTool';
import { OpenAimcpTool as _OpenAimcpTool, openAimcpTool } from './OpenAimcpTool';

export type OpenAiSessionConfigOutputToolsItem =
  | OpenAiSessionConfigOutputToolsItem.Function
  | OpenAiSessionConfigOutputToolsItem.Mcp;

export namespace OpenAiSessionConfigOutputToolsItem {
  export interface Function extends _OpenAiFunctionTool {
    type: 'function';
  }
  export interface Mcp extends _OpenAimcpTool {
    type: 'mcp';
  }
}

export const openAiSessionConfigOutputToolsItem: core.serialization.Schema<
  any,
  OpenAiSessionConfigOutputToolsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  function: core.serialization.lazyObject(
    () => openAiFunctionTool as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  mcp: core.serialization.lazyObject(
    () => openAimcpTool as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const openAiSessionConfigOutputToolsItemResponse = openAiSessionConfigOutputToolsItem;
export const openAiSessionConfigOutputToolsItemRequest = openAiSessionConfigOutputToolsItem;
