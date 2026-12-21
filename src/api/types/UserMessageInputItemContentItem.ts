import * as core from '../../core';
import { TextContentPart as _TextContentPart, textContentPart } from './TextContentPart';
import { FileContentPart as _FileContentPart, fileContentPart } from './FileContentPart';

export type UserMessageInputItemContentItem =
  | UserMessageInputItemContentItem.Text
  | UserMessageInputItemContentItem.File;

export namespace UserMessageInputItemContentItem {
  export interface Text extends _TextContentPart {
    type: 'text';
  }
  export interface File extends _FileContentPart {
    type: 'file';
  }
}

export const userMessageInputItemContentItem: core.serialization.Schema<
  any,
  UserMessageInputItemContentItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  text: core.serialization.lazyObject(
    () => textContentPart as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  file: core.serialization.lazyObject(
    () => fileContentPart as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const userMessageInputItemContentItemResponse = userMessageInputItemContentItem;
export const userMessageInputItemContentItemRequest = userMessageInputItemContentItem;
