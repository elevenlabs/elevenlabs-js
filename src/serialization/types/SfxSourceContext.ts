import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sfxSourceContextRequest,
  sfxSourceContextResponse,
} from '../../api/types/SfxSourceContext';

export const SfxSourceContext: core.serialization.Schema<
  SfxSourceContext.Raw,
  ElevenLabs.SfxSourceContext
> = sfxSourceContextResponse;

export declare namespace SfxSourceContext {
  export interface Raw {
    sound_generation_history_item_id?: string | null;
    text?: string | null;
    generation_config?: Record<string, unknown> | null;
  }
}
