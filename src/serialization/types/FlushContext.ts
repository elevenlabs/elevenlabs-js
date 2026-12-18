import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { flushContextRequest, flushContextResponse } from '../../api/types/FlushContext';

export const FlushContext: core.serialization.Schema<FlushContext.Raw, ElevenLabs.FlushContext> =
  flushContextResponse;

export declare namespace FlushContext {
  export interface Raw {
    context_id: string;
    text?: string | null;
    flush: boolean;
  }
}
