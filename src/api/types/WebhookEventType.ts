import * as core from '../../core';

export const WebhookEventType = {
  Transcript: 'transcript',
  Audio: 'audio',
  CallInitiationFailure: 'call_initiation_failure',
  AnsweringMachineDetection: 'answering_machine_detection',
  UnredactedTranscript: 'unredacted_transcript',
  UnredactedAudio: 'unredacted_audio',
} as const;

export type WebhookEventType = (typeof WebhookEventType)[keyof typeof WebhookEventType];

export const webhookEventType: core.serialization.Schema<any, WebhookEventType> =
  core.serialization.enum_([
    'transcript',
    'audio',
    'call_initiation_failure',
    'answering_machine_detection',
    'unredacted_transcript',
    'unredacted_audio',
  ]);
