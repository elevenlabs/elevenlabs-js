import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contextualUpdateRequest,
  contextualUpdateResponse,
} from '../../api/types/ContextualUpdate';
import type { ContextualUpdateType } from './ContextualUpdateType';

export const ContextualUpdate: core.serialization.Schema<
  ContextualUpdate.Raw,
  ElevenLabs.ContextualUpdate
> = contextualUpdateResponse;

export declare namespace ContextualUpdate {
  export interface Raw {
    type?: ContextualUpdateType.Raw | null;
    text: string;
    context_id?: string | null;
  }
}
