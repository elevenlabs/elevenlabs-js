import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listNewActivityParamsSmbToolType } from '../../api/types/ListNewActivityParamsSmbToolType';

export const ListNewActivityParamsSmbToolType: core.serialization.Schema<
  ListNewActivityParamsSmbToolType.Raw,
  ElevenLabs.ListNewActivityParamsSmbToolType
> = listNewActivityParamsSmbToolType;

export declare namespace ListNewActivityParamsSmbToolType {
  export type Raw = 'list_new_activity';
}
