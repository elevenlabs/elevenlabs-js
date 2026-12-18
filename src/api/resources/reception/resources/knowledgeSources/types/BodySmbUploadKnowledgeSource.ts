import * as core from '../../../../../../core';
import { BodySmbUploadKnowledgeSource } from '../client/requests/BodySmbUploadKnowledgeSource';

export type { BodySmbUploadKnowledgeSource };
/**
 * zurg schema for the BodySmbUploadKnowledgeSource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySmbUploadKnowledgeSource = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
});
export const bodySmbUploadKnowledgeSourceResponse = bodySmbUploadKnowledgeSource;
export const bodySmbUploadKnowledgeSourceRequest = bodySmbUploadKnowledgeSource;
