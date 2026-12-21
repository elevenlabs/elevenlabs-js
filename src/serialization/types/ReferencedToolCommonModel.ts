import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  referencedToolCommonModelRequest,
  referencedToolCommonModelResponse,
} from '../../api/types/ReferencedToolCommonModel';
import type { ReferencedToolCommonModelType } from './ReferencedToolCommonModelType';

export const ReferencedToolCommonModel: core.serialization.Schema<
  ReferencedToolCommonModel.Raw,
  ElevenLabs.ReferencedToolCommonModel
> = referencedToolCommonModelResponse;

export declare namespace ReferencedToolCommonModel {
  export interface Raw {
    id: string;
    type: ReferencedToolCommonModelType.Raw;
  }
}
