import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteServiceParamsSmbToolType } from '../../api/types/DeleteServiceParamsSmbToolType';

export const DeleteServiceParamsSmbToolType: core.serialization.Schema<
  DeleteServiceParamsSmbToolType.Raw,
  ElevenLabs.DeleteServiceParamsSmbToolType
> = deleteServiceParamsSmbToolType;

export declare namespace DeleteServiceParamsSmbToolType {
  export type Raw = 'delete_service';
}
