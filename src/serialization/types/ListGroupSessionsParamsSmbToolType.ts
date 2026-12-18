import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listGroupSessionsParamsSmbToolType } from '../../api/types/ListGroupSessionsParamsSmbToolType';

export const ListGroupSessionsParamsSmbToolType: core.serialization.Schema<
  ListGroupSessionsParamsSmbToolType.Raw,
  ElevenLabs.ListGroupSessionsParamsSmbToolType
> = listGroupSessionsParamsSmbToolType;

export declare namespace ListGroupSessionsParamsSmbToolType {
  export type Raw = 'list_group_sessions';
}
