import { describe, it, expect } from '@jest/globals';
import {
  receiveDubbingStreamMessage,
  receiveDubbingStreamMessageRequest,
  receiveDubbingStreamMessageResponse,
} from '../../../../../../src/api/resources/v1DubbingLive/types/ReceiveDubbingStreamMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveDubbingStreamMessage', () => {
  it('accepts branch: DubbingSessionStarted', () => {
    const value = {
      messageType: 'session_started',
      sessionId: 'test-value',
      clientSessionId: 'test-value',
    } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingStatus', () => {
    const value = { messageType: 'status', status: 'started' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingPartialTranscript', () => {
    const value = { messageType: 'partial_transcript', text: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingCommittedTranscript', () => {
    const value = {
      messageType: 'committed_transcript',
      text: 'test-value',
      segmentId: 'test-value',
      startS: 0,
      endS: 0,
      speakerId: 'test-value',
    } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingTranslation', () => {
    const value = {
      messageType: 'translation',
      text: 'test-value',
      segmentId: 'test-value',
      startS: 0,
      endS: 0,
      speakerId: 'test-value',
    } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingAudio', () => {
    const value = { messageType: 'audio', data: 'test-value', sampleRate: 1 } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingErrorPayload', () => {
    const value = { messageType: 'error', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingAuthError', () => {
    const value = { messageType: 'auth_error', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingRateLimitedError', () => {
    const value = { messageType: 'rate_limited', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingQueueOverflowError', () => {
    const value = { messageType: 'queue_overflow', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingInvalidRequestError', () => {
    const value = { messageType: 'invalid_request', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingInputError', () => {
    const value = { messageType: 'input_error', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingTranscriberError', () => {
    const value = { messageType: 'transcriber_error', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingTranslationError', () => {
    const value = { messageType: 'translation_error', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DubbingAudioOutputError', () => {
    const value = { messageType: 'audio_output_error', error: 'test-value' } as never;
    expect(() =>
      receiveDubbingStreamMessageResponse.parseOrThrow(
        receiveDubbingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
