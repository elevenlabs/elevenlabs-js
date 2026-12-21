import { describe, it, expect } from '@jest/globals';
import {
  receiveSubtitlingStreamMessage,
  receiveSubtitlingStreamMessageRequest,
  receiveSubtitlingStreamMessageResponse,
} from '../../../../../../src/api/resources/v1SubtitlingRealtime/types/ReceiveSubtitlingStreamMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveSubtitlingStreamMessage', () => {
  it('accepts branch: SubtitlingSessionStarted', () => {
    const value = {
      messageType: 'session_started',
      sessionId: 'test-value',
      clientSessionId: 'test-value',
    } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingStatus', () => {
    const value = { messageType: 'status', status: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingPartialTranscript', () => {
    const value = {
      messageType: 'partial_transcript',
      text: 'test-value',
      languageCode: 'test-value',
    } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingFinalTranscript', () => {
    const value = {
      messageType: 'final_transcript',
      text: 'test-value',
      languageCode: 'test-value',
    } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingPartialSubtitle', () => {
    const value = {
      messageType: 'partial_subtitle',
      cueIndex: 1,
      lines: ['test-value'],
      startMs: 1,
    } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingCommittedSubtitle', () => {
    const value = {
      messageType: 'committed_subtitle',
      cueIndex: 1,
      lines: ['test-value'],
      startMs: 1,
      endMs: 1,
    } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingError', () => {
    const value = { messageType: 'error', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingAuthError', () => {
    const value = { messageType: 'auth_error', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingRateLimitedError', () => {
    const value = { messageType: 'rate_limited', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingQueueOverflowError', () => {
    const value = { messageType: 'queue_overflow', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingInputError', () => {
    const value = { messageType: 'input_error', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingTranscriberError', () => {
    const value = { messageType: 'transcriber_error', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingTranslationError', () => {
    const value = { messageType: 'translation_error', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingQuotaExceededError', () => {
    const value = { messageType: 'quota_exceeded', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingPaymentIssueError', () => {
    const value = { messageType: 'payment_issue', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingUnacceptedTermsError', () => {
    const value = { messageType: 'unaccepted_terms', error: 'test-value' } as never;
    expect(() =>
      receiveSubtitlingStreamMessageResponse.parseOrThrow(
        receiveSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
