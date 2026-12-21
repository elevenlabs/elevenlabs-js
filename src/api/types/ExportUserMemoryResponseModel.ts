import * as core from '../../core';
import { RenderedUserMemoryEntity, renderedUserMemoryEntity } from './RenderedUserMemoryEntity';

export interface ExportUserMemoryResponseModel {
  /** ID of the agent whose memory was exported. */
  agentId: string;
  /** ID of the end user the export is about. */
  userId: string;
  /** When the export was taken. */
  exportedAtUnixSecs: number;
  /** Everything the agent remembers about the user, by who or what it is about, the user first. Includes what is no longer believed. */
  entities: RenderedUserMemoryEntity[];
}
/**
 * zurg schema for the ExportUserMemoryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exportUserMemoryResponseModel: core.serialization.Schema<
  any,
  ExportUserMemoryResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  userId: core.serialization.property('user_id', core.serialization.string()),
  exportedAtUnixSecs: core.serialization.property(
    'exported_at_unix_secs',
    core.serialization.number(),
  ),
  entities: core.serialization.list(core.serialization.lazy(() => renderedUserMemoryEntity)),
});
export const exportUserMemoryResponseModelResponse = exportUserMemoryResponseModel;
export const exportUserMemoryResponseModelRequest = exportUserMemoryResponseModel;
