import { describe, it, expect } from '@jest/globals';
import {
  multimodalMessage,
  multimodalMessageRequest,
  multimodalMessageResponse,
} from '../../../../src/api/types/MultimodalMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MultimodalMessage', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'multimodal_message',
      text: {
        id: 'test-value',
        type: 'user_message',
        text: 'test-value',
        userIdentifier: 'test-value',
        sourceMedium: 'audio',
      },
      file: { type: 'file_input', fileId: 'test-value' },
      files: [{ type: 'file_input', fileId: 'test-value' }],
    } as never;
    const wire = multimodalMessageRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      text: {
        id: 'test-value',
        type: 'user_message',
        text: 'test-value',
        userIdentifier: 'test-value',
        sourceMedium: 'audio',
      },
      file: { type: 'file_input', fileId: 'test-value' },
      files: [{ type: 'file_input', fileId: 'test-value' }],
    } as never;
    const wire = multimodalMessageRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      type: 'multimodal_message',
      file: { type: 'file_input', fileId: 'test-value' },
      files: [{ type: 'file_input', fileId: 'test-value' }],
    } as never;
    const wire = multimodalMessageRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = {
      type: 'multimodal_message',
      text: {
        id: 'test-value',
        type: 'user_message',
        text: 'test-value',
        userIdentifier: 'test-value',
        sourceMedium: 'audio',
      },
      files: [{ type: 'file_input', fileId: 'test-value' }],
    } as never;
    const wire = multimodalMessageRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit files', () => {
    const value = {
      type: 'multimodal_message',
      text: {
        id: 'test-value',
        type: 'user_message',
        text: 'test-value',
        userIdentifier: 'test-value',
        sourceMedium: 'audio',
      },
      file: { type: 'file_input', fileId: 'test-value' },
    } as never;
    const wire = multimodalMessageRequest.jsonOrThrow(value);
    const roundTripped = multimodalMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
