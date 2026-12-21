import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listDubbingRequestOrderDirection } from '../../../../api/resources/dubbing/types/ListDubbingRequestOrderDirection';

export const ListDubbingRequestOrderDirection: core.serialization.Schema<
  ListDubbingRequestOrderDirection.Raw,
  ElevenLabs.dubbing.ListDubbingRequestOrderDirection
> = listDubbingRequestOrderDirection;

export declare namespace ListDubbingRequestOrderDirection {
  export type Raw = 'DESCENDING' | 'ASCENDING';
}
