import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { externalSyncProvider } from '../../api/types/ExternalSyncProvider';

export const ExternalSyncProvider: core.serialization.Schema<
  ExternalSyncProvider.Raw,
  ElevenLabs.ExternalSyncProvider
> = externalSyncProvider;

export declare namespace ExternalSyncProvider {
  export type Raw = 'google_drive' | 'sharepoint';
}
