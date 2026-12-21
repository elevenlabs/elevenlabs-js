import { describe, it, expect } from '@jest/globals';
import {
  receiveTranslateStreamMessage,
  receiveTranslateStreamMessageRequest,
  receiveTranslateStreamMessageResponse,
} from '../../../../../../src/api/resources/v1TranslationRealtime/types/ReceiveTranslateStreamMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveTranslateStreamMessage', () => {
  it('accepts branch: TranslateSessionStarted', () => {
    const value = {
      messageType: 'session_started',
      sessionId: 'test-value',
      clientSessionId: 'test-value',
    } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateStatus', () => {
    const value = { messageType: 'status', status: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslatePartialTranscript', () => {
    const value = {
      messageType: 'partial_transcript',
      text: 'test-value',
      languageCode: 'test-value',
    } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateFinalTranscript', () => {
    const value = {
      messageType: 'final_transcript',
      text: 'test-value',
      languageCode: 'test-value',
    } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateTranslation', () => {
    const value = { messageType: 'translation', text: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateAudio', () => {
    const value = { messageType: 'audio', data: 'test-value', sampleRate: 1 } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateError', () => {
    const value = { messageType: 'error', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateAuthError', () => {
    const value = { messageType: 'auth_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateRateLimitedError', () => {
    const value = { messageType: 'rate_limited', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateQueueOverflowError', () => {
    const value = { messageType: 'queue_overflow', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateInputError', () => {
    const value = { messageType: 'input_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateTranscriberError', () => {
    const value = { messageType: 'transcriber_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateTranslationError', () => {
    const value = { messageType: 'translation_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateAudioOutputError', () => {
    const value = { messageType: 'audio_output_error', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateQuotaExceededError', () => {
    const value = { messageType: 'quota_exceeded', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslatePaymentIssueError', () => {
    const value = { messageType: 'payment_issue', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TranslateUnacceptedTermsError', () => {
    const value = { messageType: 'unaccepted_terms', error: 'test-value' } as never;
    expect(() =>
      receiveTranslateStreamMessageResponse.parseOrThrow(
        receiveTranslateStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
