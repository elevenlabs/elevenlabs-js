import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  renderedUserMemoryEntityRequest,
  renderedUserMemoryEntityResponse,
} from '../../api/types/RenderedUserMemoryEntity';
import type { RenderedUserMemoryFact } from './RenderedUserMemoryFact';

export const RenderedUserMemoryEntity: core.serialization.Schema<
  RenderedUserMemoryEntity.Raw,
  ElevenLabs.RenderedUserMemoryEntity
> = renderedUserMemoryEntityResponse;

export declare namespace RenderedUserMemoryEntity {
  export interface Raw {
    id: string;
    name: string;
    type: string;
    is_user: boolean;
    relations: RenderedUserMemoryFact.Raw[];
    facts: RenderedUserMemoryFact.Raw[];
    events: RenderedUserMemoryFact.Raw[];
  }
}
