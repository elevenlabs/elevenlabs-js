import {
  KnowledgeBaseDependentType,
  knowledgeBaseDependentType,
} from '../../../../../../../../types/KnowledgeBaseDependentType';

export interface BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost {
  /** Type of dependent agents to return. */
  dependentType?: KnowledgeBaseDependentType;
  /** How many documents to return at maximum. Can not exceed 100, defaults to 30. */
  pageSize?: number;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
  /** The ids of documents or folders from the knowledge base. */
  documentIds: string[];
}
