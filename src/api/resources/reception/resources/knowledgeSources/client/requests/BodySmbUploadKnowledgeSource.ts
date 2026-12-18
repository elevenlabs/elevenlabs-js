import type * as core from '../../../../../../../core';

export interface BodySmbUploadKnowledgeSource {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** The document the receptionist should learn from. */
  file: core.file.Uploadable;
}
