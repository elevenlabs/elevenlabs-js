import {
  EmbeddingModelEnum,
  embeddingModelEnum,
} from '../../../../../../../../../../types/EmbeddingModelEnum';

export interface GetChunkRequest {
  /** The embedding model used to retrieve the chunk. */
  embeddingModel?: EmbeddingModelEnum;
}
