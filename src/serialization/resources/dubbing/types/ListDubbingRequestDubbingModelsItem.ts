import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listDubbingRequestDubbingModelsItem } from '../../../../api/resources/dubbing/types/ListDubbingRequestDubbingModelsItem';

export const ListDubbingRequestDubbingModelsItem: core.serialization.Schema<
  ListDubbingRequestDubbingModelsItem.Raw,
  ElevenLabs.dubbing.ListDubbingRequestDubbingModelsItem
> = listDubbingRequestDubbingModelsItem;

export declare namespace ListDubbingRequestDubbingModelsItem {
  export type Raw = 'dubbing_v1' | 'dubbing_v2';
}
