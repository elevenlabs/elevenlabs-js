import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingSettingsResponseNotifiersItem } from '../../api/types/AlertingSettingsResponseNotifiersItem';
import type { AlertingSettingsResponseNotifiersItem } from './AlertingSettingsResponseNotifiersItem';

export const AlertingSettingsResponseNotifiers: core.serialization.Schema<
  AlertingSettingsResponseNotifiers.Raw,
  ElevenLabs.AlertingSettingsResponseNotifiers
> = core.serialization.list(core.serialization.lazy(() => alertingSettingsResponseNotifiersItem));

export declare namespace AlertingSettingsResponseNotifiers {
  export type Raw = AlertingSettingsResponseNotifiersItem.Raw[];
}
