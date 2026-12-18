import { FinetuneVisibility, finetuneVisibility } from '../../../../../../types/FinetuneVisibility';
import { FinetuneCreatedBy, finetuneCreatedBy } from '../../../../../../types/FinetuneCreatedBy';
import {
  ListFinetunesRequestSort,
  listFinetunesRequestSort,
} from '../../types/ListFinetunesRequestSort';
import {
  ListFinetunesRequestSortDirection,
  listFinetunesRequestSortDirection,
} from '../../types/ListFinetunesRequestSortDirection';

export interface ListFinetunesRequest {
  /** Used for fetching the next page. Cursor is returned in the response. */
  cursor?: string;
  /** How many finetunes to return. Max 150, default 50. */
  pageSize?: number;
  /** Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes. */
  visibility?: FinetuneVisibility;
  /** Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators. */
  createdBy?: FinetuneCreatedBy;
  /** Sort by field (created_at or name) */
  sort?: ListFinetunesRequestSort;
  /** Sort direction (asc or desc) */
  sortDirection?: ListFinetunesRequestSortDirection;
}
