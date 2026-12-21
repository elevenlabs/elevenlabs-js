import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  renderedUserMemoryFactRequest,
  renderedUserMemoryFactResponse,
} from '../../api/types/RenderedUserMemoryFact';

export const RenderedUserMemoryFact: core.serialization.Schema<
  RenderedUserMemoryFact.Raw,
  ElevenLabs.RenderedUserMemoryFact
> = renderedUserMemoryFactResponse;

export declare namespace RenderedUserMemoryFact {
  export interface Raw {
    id: string;
    attribute: string;
    text: string;
    valid_from?: string | null;
    valid_to?: string | null;
    learned_at_unix_secs: number;
    invalidated_at_unix_secs?: number | null;
    reference_count: number;
    last_seen_conversation_id: string;
  }
}
