import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  readerResourceResponseModelRequest,
  readerResourceResponseModelResponse,
} from '../../api/types/ReaderResourceResponseModel';
import type { ReaderResourceResponseModelResourceType } from './ReaderResourceResponseModelResourceType';

export const ReaderResourceResponseModel: core.serialization.Schema<
  ReaderResourceResponseModel.Raw,
  ElevenLabs.ReaderResourceResponseModel
> = readerResourceResponseModelResponse;

export declare namespace ReaderResourceResponseModel {
  export interface Raw {
    resource_type: ReaderResourceResponseModelResourceType.Raw;
    resource_id: string;
  }
}
