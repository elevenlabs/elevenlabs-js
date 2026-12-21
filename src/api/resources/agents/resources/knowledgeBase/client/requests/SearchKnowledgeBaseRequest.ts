import {
  KnowledgeBaseDocumentType,
  knowledgeBaseDocumentType,
} from '../../../../../../types/KnowledgeBaseDocumentType';

export interface SearchKnowledgeBaseRequest {
  /** The search query text */
  query: string;
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** If present, the endpoint will return only documents of the given types. */
  types?: KnowledgeBaseDocumentType | KnowledgeBaseDocumentType[];
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
