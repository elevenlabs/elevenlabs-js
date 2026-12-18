import * as core from '../../../../../../../../core';

export interface BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost {
  /** Verification documents */
  files: core.file.Uploadable[];
  /** Extra text to be used in the manual verification process. */
  extraText?: string;
}
/**
 * zurg schema for the BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost: core.serialization.Schema<
  any,
  BodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost
> = core.serialization.object({
  files: core.serialization.list(
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >,
  ),
  extraText: core.serialization.property('extra_text', core.serialization.string().optional()),
});
export const bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostResponse =
  bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost;
export const bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPostRequest =
  bodyRequestManualVerificationV1VoicesPvcVoiceIdVerificationPost;
