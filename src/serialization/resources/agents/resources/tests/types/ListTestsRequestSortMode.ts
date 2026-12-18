import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listTestsRequestSortMode } from '../../../../../../api/resources/agents/resources/tests/types/ListTestsRequestSortMode';

export const ListTestsRequestSortMode: core.serialization.Schema<
  ListTestsRequestSortMode.Raw,
  ElevenLabs.agents.tests.ListTestsRequestSortMode
> = listTestsRequestSortMode;

export declare namespace ListTestsRequestSortMode {
  export type Raw = 'default' | 'folders_first';
}
