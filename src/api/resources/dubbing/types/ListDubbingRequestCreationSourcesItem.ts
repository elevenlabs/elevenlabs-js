import * as core from '../../../../core';

export const ListDubbingRequestCreationSourcesItem = {
  FlowNode: 'flow_node',
  DubbingUi: 'dubbing_ui',
  DubbingApi: 'dubbing_api',
} as const;

export type ListDubbingRequestCreationSourcesItem =
  (typeof ListDubbingRequestCreationSourcesItem)[keyof typeof ListDubbingRequestCreationSourcesItem];

export const listDubbingRequestCreationSourcesItem: core.serialization.Schema<
  any,
  ListDubbingRequestCreationSourcesItem
> = core.serialization.enum_(['flow_node', 'dubbing_ui', 'dubbing_api']);
