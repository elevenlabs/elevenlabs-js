import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  ragIndexRequestModelRequest,
  ragIndexRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/document/types/RagIndexRequestModel';
import type { EmbeddingModelEnum } from '../../../../../../../types/EmbeddingModelEnum';

export const RagIndexRequestModel: core.serialization.Schema<
  RagIndexRequestModel.Raw,
  ElevenLabs.agents.knowledgeBase.document.RagIndexRequestModel
> = ragIndexRequestModelResponse;

export declare namespace RagIndexRequestModel {
  export interface Raw {
    model: EmbeddingModelEnum.Raw;
  }
}
