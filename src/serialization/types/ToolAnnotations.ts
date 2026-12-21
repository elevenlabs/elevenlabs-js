import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { toolAnnotationsRequest, toolAnnotationsResponse } from '../../api/types/ToolAnnotations';

export const ToolAnnotations: core.serialization.Schema<
  ToolAnnotations.Raw,
  ElevenLabs.ToolAnnotations
> = toolAnnotationsResponse;

export declare namespace ToolAnnotations {
  export interface Raw {
    title?: string | null;
    readOnlyHint?: boolean | null;
    destructiveHint?: boolean | null;
    idempotentHint?: boolean | null;
    openWorldHint?: boolean | null;
  }
}
