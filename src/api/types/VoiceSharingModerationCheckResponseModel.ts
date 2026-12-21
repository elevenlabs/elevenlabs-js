import * as core from '../../core';

export interface VoiceSharingModerationCheckResponseModel {
  /** The date the moderation check was made in Unix time. */
  dateCheckedUnix?: number;
  /** The name value of the voice. */
  nameValue?: string;
  /** Whether the name check was successful. */
  nameCheck?: boolean;
  /** The description value of the voice. */
  descriptionValue?: string;
  /** Whether the description check was successful. */
  descriptionCheck?: boolean;
  /** A list of sample IDs. */
  sampleIds?: string[];
  /** A list of sample checks. */
  sampleChecks?: number[];
  /** A list of captcha IDs. */
  captchaIds?: string[];
  /** A list of CAPTCHA check values. */
  captchaChecks?: number[];
}
/**
 * zurg schema for the VoiceSharingModerationCheckResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSharingModerationCheckResponseModel: core.serialization.Schema<
  any,
  VoiceSharingModerationCheckResponseModel
> = core.serialization.object({
  dateCheckedUnix: core.serialization.property(
    'date_checked_unix',
    core.serialization.number().optional(),
  ),
  nameValue: core.serialization.property('name_value', core.serialization.string().optional()),
  nameCheck: core.serialization.property('name_check', core.serialization.boolean().optional()),
  descriptionValue: core.serialization.property(
    'description_value',
    core.serialization.string().optional(),
  ),
  descriptionCheck: core.serialization.property(
    'description_check',
    core.serialization.boolean().optional(),
  ),
  sampleIds: core.serialization.property(
    'sample_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  sampleChecks: core.serialization.property(
    'sample_checks',
    core.serialization.list(core.serialization.number()).optional(),
  ),
  captchaIds: core.serialization.property(
    'captcha_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  captchaChecks: core.serialization.property(
    'captcha_checks',
    core.serialization.list(core.serialization.number()).optional(),
  ),
});
export const voiceSharingModerationCheckResponseModelResponse =
  voiceSharingModerationCheckResponseModel;
export const voiceSharingModerationCheckResponseModelRequest =
  voiceSharingModerationCheckResponseModel;
