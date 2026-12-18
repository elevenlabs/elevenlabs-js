import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { markActivityReadParamsSmbToolType } from '../../api/types/MarkActivityReadParamsSmbToolType';

export const MarkActivityReadParamsSmbToolType: core.serialization.Schema<
  MarkActivityReadParamsSmbToolType.Raw,
  ElevenLabs.MarkActivityReadParamsSmbToolType
> = markActivityReadParamsSmbToolType;

export declare namespace MarkActivityReadParamsSmbToolType {
  export type Raw = 'mark_activity_read';
}
