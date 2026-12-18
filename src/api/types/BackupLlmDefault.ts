import * as core from '../../core';
import {
  BackupLlmDefaultPreference,
  backupLlmDefaultPreference,
} from './BackupLlmDefaultPreference';

export interface BackupLlmDefault {
  preference?: 'default';
}
/**
 * zurg schema for the BackupLlmDefault model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const backupLlmDefault: core.serialization.Schema<any, BackupLlmDefault> =
  core.serialization.object({}) as unknown as core.serialization.Schema<any, BackupLlmDefault>;
export const backupLlmDefaultResponse = backupLlmDefault;
export const backupLlmDefaultRequest = backupLlmDefault;
