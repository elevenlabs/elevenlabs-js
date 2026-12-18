import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contextualUpdateInfoRequest,
  contextualUpdateInfoResponse,
} from '../../api/types/ContextualUpdateInfo';

export const ContextualUpdateInfo: core.serialization.Schema<
  ContextualUpdateInfo.Raw,
  ElevenLabs.ContextualUpdateInfo
> = contextualUpdateInfoResponse;

export declare namespace ContextualUpdateInfo {
  export interface Raw {
    context_id: string;
    is_superseded?: boolean | null;
  }
}
