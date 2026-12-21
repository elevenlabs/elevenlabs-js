import * as core from '../../core';
import {
  BackupLlmDisabledPreference,
  backupLlmDisabledPreference,
} from './BackupLlmDisabledPreference';

export interface BackupLlmDisabled {
  preference?: 'disabled';
}
/**
 * zurg schema for the BackupLlmDisabled model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const backupLlmDisabled: core.serialization.Schema<any, BackupLlmDisabled> =
  core.serialization.object({}) as unknown as core.serialization.Schema<any, BackupLlmDisabled>;
export const backupLlmDisabledResponse = backupLlmDisabled;
export const backupLlmDisabledRequest = backupLlmDisabled;
