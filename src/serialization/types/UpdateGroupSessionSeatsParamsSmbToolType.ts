import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateGroupSessionSeatsParamsSmbToolType } from '../../api/types/UpdateGroupSessionSeatsParamsSmbToolType';

export const UpdateGroupSessionSeatsParamsSmbToolType: core.serialization.Schema<
  UpdateGroupSessionSeatsParamsSmbToolType.Raw,
  ElevenLabs.UpdateGroupSessionSeatsParamsSmbToolType
> = updateGroupSessionSeatsParamsSmbToolType;

export declare namespace UpdateGroupSessionSeatsParamsSmbToolType {
  export type Raw = 'update_group_session_seats';
}
