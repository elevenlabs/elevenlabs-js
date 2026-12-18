import * as core from '../../core';
import {
  OpenAiFunctionTool as _OpenAiFunctionTool,
  openAiFunctionTool,
} from './OpenAiFunctionTool';
import { OpenAimcpTool as _OpenAimcpTool, openAimcpTool } from './OpenAimcpTool';

export type OpenAiSessionConfigInputToolsItem =
  | OpenAiSessionConfigInputToolsItem.Function
  | OpenAiSessionConfigInputToolsItem.Mcp;

export namespace OpenAiSessionConfigInputToolsItem {
  export interface Function extends _OpenAiFunctionTool {
    type: 'function';
  }
  export interface Mcp extends _OpenAimcpTool {
    type: 'mcp';
  }
}

export const openAiSessionConfigInputToolsItem: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputToolsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  function: core.serialization.lazyObject(
    () => openAiFunctionTool as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  mcp: core.serialization.lazyObject(
    () => openAimcpTool as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const openAiSessionConfigInputToolsItemResponse = openAiSessionConfigInputToolsItem;
export const openAiSessionConfigInputToolsItemRequest = openAiSessionConfigInputToolsItem;
