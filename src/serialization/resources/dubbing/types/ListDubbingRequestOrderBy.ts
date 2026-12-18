import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listDubbingRequestOrderBy } from '../../../../api/resources/dubbing/types/ListDubbingRequestOrderBy';

export const ListDubbingRequestOrderBy: core.serialization.Schema<
  ListDubbingRequestOrderBy.Raw,
  ElevenLabs.dubbing.ListDubbingRequestOrderBy
> = listDubbingRequestOrderBy;

export declare namespace ListDubbingRequestOrderBy {
  export type Raw = 'created_at' | 'name';
}
