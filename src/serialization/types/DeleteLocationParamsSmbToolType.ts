import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteLocationParamsSmbToolType } from '../../api/types/DeleteLocationParamsSmbToolType';

export const DeleteLocationParamsSmbToolType: core.serialization.Schema<
  DeleteLocationParamsSmbToolType.Raw,
  ElevenLabs.DeleteLocationParamsSmbToolType
> = deleteLocationParamsSmbToolType;

export declare namespace DeleteLocationParamsSmbToolType {
  export type Raw = 'delete_location';
}
