import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listProjectRequestSortDirection } from '../../../../../../api/resources/dubbing/resources/project/types/ListProjectRequestSortDirection';

export const ListProjectRequestSortDirection: core.serialization.Schema<
  ListProjectRequestSortDirection.Raw,
  ElevenLabs.dubbing.project.ListProjectRequestSortDirection
> = listProjectRequestSortDirection;

export declare namespace ListProjectRequestSortDirection {
  export type Raw = 'ASCENDING' | 'DESCENDING';
}
