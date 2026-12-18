import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listDubbingRequestCreationSourcesItem } from '../../../../api/resources/dubbing/types/ListDubbingRequestCreationSourcesItem';

export const ListDubbingRequestCreationSourcesItem: core.serialization.Schema<
  ListDubbingRequestCreationSourcesItem.Raw,
  ElevenLabs.dubbing.ListDubbingRequestCreationSourcesItem
> = listDubbingRequestCreationSourcesItem;

export declare namespace ListDubbingRequestCreationSourcesItem {
  export type Raw = 'flow_node' | 'dubbing_ui' | 'dubbing_api';
}
