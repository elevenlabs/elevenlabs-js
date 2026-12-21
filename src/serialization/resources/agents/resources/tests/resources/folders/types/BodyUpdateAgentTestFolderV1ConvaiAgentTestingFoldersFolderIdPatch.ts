import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchRequest,
  bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchResponse,
} from '../../../../../../../../api/resources/agents/resources/tests/resources/folders/types/BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch';

export const BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch: core.serialization.Schema<
  BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch.Raw,
  ElevenLabs.agents.tests.folders.BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch
> = bodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatchResponse;

export declare namespace BodyUpdateAgentTestFolderV1ConvaiAgentTestingFoldersFolderIdPatch {
  export interface Raw {
    name: string;
  }
}
