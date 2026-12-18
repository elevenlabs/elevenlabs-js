import * as core from '../../core';

export const ReaderResourceResponseModelResourceType = {
  Read: 'read',
  Collection: 'collection',
} as const;

export type ReaderResourceResponseModelResourceType =
  (typeof ReaderResourceResponseModelResourceType)[keyof typeof ReaderResourceResponseModelResourceType];

export const readerResourceResponseModelResourceType: core.serialization.Schema<
  any,
  ReaderResourceResponseModelResourceType
> = core.serialization.enum_(['read', 'collection']);
