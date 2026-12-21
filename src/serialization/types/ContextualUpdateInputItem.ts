import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contextualUpdateInputItemRequest,
  contextualUpdateInputItemResponse,
} from '../../api/types/ContextualUpdateInputItem';
import type { ContextualUpdateInputItemType } from './ContextualUpdateInputItemType';
import type { ContextualUpdatePlacement } from './ContextualUpdatePlacement';

export const ContextualUpdateInputItem: core.serialization.Schema<
  ContextualUpdateInputItem.Raw,
  ElevenLabs.ContextualUpdateInputItem
> = contextualUpdateInputItemResponse as unknown as core.serialization.Schema<
  ContextualUpdateInputItem.Raw,
  ElevenLabs.ContextualUpdateInputItem
>;

export declare namespace ContextualUpdateInputItem {
  export interface Raw {
    type: ContextualUpdateInputItemType.Raw;
    text: string;
    context_id: string;
    placement?: ContextualUpdatePlacement.Raw | null;
  }
}
