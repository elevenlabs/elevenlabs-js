import * as core from '../../core';
import { RenderedUserMemoryFact, renderedUserMemoryFact } from './RenderedUserMemoryFact';

export interface RenderedUserMemoryEntity {
  /** ID of the entity, to delete it with everything known about it. */
  id: string;
  /** e.g. `Piotr N`. The user themselves is `user`. */
  name: string;
  /** e.g. `person`, `company`, `dog`. */
  type: string;
  /** Whether this is the user themselves. */
  isUser: boolean;
  /** How the user relates to it, e.g. `colleague`. */
  relations: RenderedUserMemoryFact[];
  /** What holds about it until something replaces it. */
  facts: RenderedUserMemoryFact[];
  /** Things that happened once. */
  events: RenderedUserMemoryFact[];
}
/**
 * zurg schema for the RenderedUserMemoryEntity model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const renderedUserMemoryEntity: core.serialization.Schema<any, RenderedUserMemoryEntity> =
  core.serialization.object({
    id: core.serialization.string(),
    name: core.serialization.string(),
    type: core.serialization.string(),
    isUser: core.serialization.property('is_user', core.serialization.boolean()),
    relations: core.serialization.list(core.serialization.lazy(() => renderedUserMemoryFact)),
    facts: core.serialization.list(core.serialization.lazy(() => renderedUserMemoryFact)),
    events: core.serialization.list(core.serialization.lazy(() => renderedUserMemoryFact)),
  });
export const renderedUserMemoryEntityResponse = renderedUserMemoryEntity;
export const renderedUserMemoryEntityRequest = renderedUserMemoryEntity;
