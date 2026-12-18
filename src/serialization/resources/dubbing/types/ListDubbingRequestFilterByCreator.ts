import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listDubbingRequestFilterByCreator } from '../../../../api/resources/dubbing/types/ListDubbingRequestFilterByCreator';

export const ListDubbingRequestFilterByCreator: core.serialization.Schema<
  ListDubbingRequestFilterByCreator.Raw,
  ElevenLabs.dubbing.ListDubbingRequestFilterByCreator
> = listDubbingRequestFilterByCreator;

export declare namespace ListDubbingRequestFilterByCreator {
  export type Raw = 'personal' | 'others' | 'all';
}
