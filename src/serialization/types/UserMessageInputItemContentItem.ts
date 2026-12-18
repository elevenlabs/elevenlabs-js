import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userMessageInputItemContentItemRequest,
  userMessageInputItemContentItemResponse,
} from '../../api/types/UserMessageInputItemContentItem';
import type { FileContentPart as _FileContentPart } from './FileContentPart';
import type { TextContentPart as _TextContentPart } from './TextContentPart';

export const UserMessageInputItemContentItem: core.serialization.Schema<
  UserMessageInputItemContentItem.Raw,
  ElevenLabs.UserMessageInputItemContentItem
> = userMessageInputItemContentItemResponse;

export declare namespace UserMessageInputItemContentItem {
  export type Raw = UserMessageInputItemContentItem.Text | UserMessageInputItemContentItem.File;

  export interface Text extends _TextContentPart.Raw {
    type: 'text';
  }
  export interface File extends _FileContentPart.Raw {
    type: 'file';
  }
}
