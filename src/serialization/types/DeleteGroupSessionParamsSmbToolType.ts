import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteGroupSessionParamsSmbToolType } from '../../api/types/DeleteGroupSessionParamsSmbToolType';

export const DeleteGroupSessionParamsSmbToolType: core.serialization.Schema<
  DeleteGroupSessionParamsSmbToolType.Raw,
  ElevenLabs.DeleteGroupSessionParamsSmbToolType
> = deleteGroupSessionParamsSmbToolType;

export declare namespace DeleteGroupSessionParamsSmbToolType {
  export type Raw = 'delete_group_session';
}
