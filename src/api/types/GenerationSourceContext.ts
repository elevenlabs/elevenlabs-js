import * as core from '../../core';
import {
  GenerationSourceContextSourceType,
  generationSourceContextSourceType,
} from './GenerationSourceContextSourceType';
import { ReferenceVideo, referenceVideo } from './ReferenceVideo';

export interface GenerationSourceContext {
  sourceType?: GenerationSourceContextSourceType;
  generationId: string;
  prompt?: string;
  modelId: string;
  modelProvider?: string;
  generationSessionId?: string;
  sessionIterationId?: string;
  modelParameters?: Record<string, unknown>;
  extendVideo?: ReferenceVideo;
}
/**
 * zurg schema for the GenerationSourceContext model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const generationSourceContext: core.serialization.Schema<any, GenerationSourceContext> =
  core.serialization.object({
    sourceType: core.serialization.property(
      'source_type',
      core.serialization.lazy(() => generationSourceContextSourceType).optional(),
    ),
    generationId: core.serialization.property('generation_id', core.serialization.string()),
    prompt: core.serialization.string().optional(),
    modelId: core.serialization.property('model_id', core.serialization.string()),
    modelProvider: core.serialization.property(
      'model_provider',
      core.serialization.string().optional(),
    ),
    generationSessionId: core.serialization.property(
      'generation_session_id',
      core.serialization.string().optional(),
    ),
    sessionIterationId: core.serialization.property(
      'session_iteration_id',
      core.serialization.string().optional(),
    ),
    modelParameters: core.serialization.property(
      'model_parameters',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    extendVideo: core.serialization.property(
      'extend_video',
      core.serialization.lazy(() => referenceVideo).optional(),
    ),
  });
export const generationSourceContextResponse = generationSourceContext;
export const generationSourceContextRequest = generationSourceContext;
