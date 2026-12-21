import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest,
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostResponse,
} from '../../../../../../../../api/resources/agents/resources/tests/resources/folders/types/BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost';

export const BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost: core.serialization.Schema<
  BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost.Raw,
  ElevenLabs.agents.tests.folders.BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost
> = bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostResponse;

export declare namespace BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost {
  export interface Raw {
    name: string;
    parent_folder_id?: string | null;
  }
}
