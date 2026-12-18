import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { readerResourceResponseModelResourceType } from '../../api/types/ReaderResourceResponseModelResourceType';

export const ReaderResourceResponseModelResourceType: core.serialization.Schema<
  ReaderResourceResponseModelResourceType.Raw,
  ElevenLabs.ReaderResourceResponseModelResourceType
> = readerResourceResponseModelResourceType;

export declare namespace ReaderResourceResponseModelResourceType {
  export type Raw = 'read' | 'collection';
}
