import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostRequest,
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostResponse,
} from '../../../../../../api/resources/agents/resources/tests/types/BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost';

export const BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost: core.serialization.Schema<
  BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost.Raw,
  ElevenLabs.agents.tests.BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost
> = bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostResponse;

export declare namespace BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost {
  export interface Raw {
    entity_ids: string[];
    move_to?: string | null;
  }
}
