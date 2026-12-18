import {
  EmbeddingModelEnum,
  embeddingModelEnum,
} from '../../../../../../../../../../types/EmbeddingModelEnum';

export interface ListChunksRequest {
  /** The embedding model used to retrieve the chunk. */
  embeddingModel: EmbeddingModelEnum;
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
