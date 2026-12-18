import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { alertingSettingsNotifiersItem } from '../../api/types/AlertingSettingsNotifiersItem';
import type { AlertingSettingsNotifiersItem } from './AlertingSettingsNotifiersItem';

export const AlertingSettingsNotifiers: core.serialization.Schema<
  AlertingSettingsNotifiers.Raw,
  ElevenLabs.AlertingSettingsNotifiers
> = core.serialization.list(core.serialization.lazy(() => alertingSettingsNotifiersItem));

export declare namespace AlertingSettingsNotifiers {
  export type Raw = AlertingSettingsNotifiersItem.Raw[];
}
