import * as core from '../../../../../../../../core';

export interface BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch {
  /** The new name for the folder */
  name: string;
}
/**
 * zurg schema for the BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch: core.serialization.Schema<
  any,
  BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch
> = core.serialization.object({
  name: core.serialization.string(),
});
export const bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchResponse =
  bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch;
export const bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchRequest =
  bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch;
