import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textOutputItemRequest, textOutputItemResponse } from '../../api/types/TextOutputItem';
import type { TextOutputItemRole } from './TextOutputItemRole';
import type { TextOutputItemType } from './TextOutputItemType';

export const TextOutputItem: core.serialization.Schema<
  TextOutputItem.Raw,
  ElevenLabs.TextOutputItem
> = textOutputItemResponse;

export declare namespace TextOutputItem {
  export interface Raw {
    type?: TextOutputItemType.Raw | null;
    role: TextOutputItemRole.Raw;
    id?: string | null;
    text: string;
    created_at_unix_ms?: number | null;
  }
}
