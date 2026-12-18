import { describe, it, expect } from '@jest/globals';
import {
  clientToolResultItem,
  clientToolResultItemRequest,
  clientToolResultItemResponse,
} from '../../../../src/api/types/ClientToolResultItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClientToolResultItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
      files: [
        {
          type: 'file',
          source: {
            type: 'base64',
            filename: 'test-value',
            mediaType: 'image/png',
            data: 'test-value',
          },
        },
      ],
    } as never;
    const wire = clientToolResultItemRequest.jsonOrThrow(value);
    const roundTripped = clientToolResultItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorType', () => {
    const value = {
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
      files: [
        {
          type: 'file',
          source: {
            type: 'base64',
            filename: 'test-value',
            mediaType: 'image/png',
            data: 'test-value',
          },
        },
      ],
    } as never;
    const wire = clientToolResultItemRequest.jsonOrThrow(value);
    const roundTripped = clientToolResultItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit files', () => {
    const value = {
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
    } as never;
    const wire = clientToolResultItemRequest.jsonOrThrow(value);
    const roundTripped = clientToolResultItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string toolCallId', () => {
    const value = {
      toolCallId: 42,
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
      files: [
        {
          type: 'file',
          source: {
            type: 'base64',
            filename: 'test-value',
            mediaType: 'image/png',
            data: 'test-value',
          },
        },
      ],
    } as unknown;
    expect(() => clientToolResultItemRequest.jsonOrThrow(value)).toThrow();
  });
});
