import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  generationSourceContextRequest,
  generationSourceContextResponse,
} from '../../api/types/GenerationSourceContext';
import type { GenerationSourceContextSourceType } from './GenerationSourceContextSourceType';
import type { ReferenceVideo } from './ReferenceVideo';

export const GenerationSourceContext: core.serialization.Schema<
  GenerationSourceContext.Raw,
  ElevenLabs.GenerationSourceContext
> = generationSourceContextResponse;

export declare namespace GenerationSourceContext {
  export interface Raw {
    source_type?: GenerationSourceContextSourceType.Raw | null;
    generation_id: string;
    prompt?: string | null;
    model_id: string;
    model_provider?: string | null;
    generation_session_id?: string | null;
    session_iteration_id?: string | null;
    model_parameters?: Record<string, unknown> | null;
    extend_video?: ReferenceVideo.Raw | null;
  }
}
