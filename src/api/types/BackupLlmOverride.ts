import * as core from '../../core';
import {
  BackupLlmOverridePreference,
  backupLlmOverridePreference,
} from './BackupLlmOverridePreference';
import { Llm, llm } from './Llm';

export interface BackupLlmOverride {
  preference?: 'override';
  order: Llm[];
}
/**
 * zurg schema for the BackupLlmOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const backupLlmOverride: core.serialization.Schema<any, BackupLlmOverride> =
  core.serialization.object({
    order: core.serialization.list(core.serialization.lazy(() => llm)),
  }) as unknown as core.serialization.Schema<any, BackupLlmOverride>;
export const backupLlmOverrideResponse = backupLlmOverride;
export const backupLlmOverrideRequest = backupLlmOverride;
