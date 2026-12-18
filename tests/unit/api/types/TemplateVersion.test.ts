import { describe, it, expect } from '@jest/globals';
import {
  templateVersion,
  templateVersionRequest,
  templateVersionResponse,
} from '../../../../src/api/types/TemplateVersion';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateVersion', () => {
  it('round-trips fully populated', () => {
    const value = {
      versionId: 'test-value',
      publishedAtUnix: 1,
      isLatest: true,
      inputs: [
        {
          id: 'test-value',
          contentSchema: {
            title: 'test-value',
            description: 'test-value',
            enum: ['test-value'],
            type: 'string',
          },
        },
      ],
      outputs: [
        {
          id: 'test-value',
          contentSchema: {
            title: 'test-value',
            description: 'test-value',
            enum: ['test-value'],
            type: 'string',
          },
        },
      ],
    } as never;
    const wire = templateVersionRequest.jsonOrThrow(value);
    const roundTripped = templateVersionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string versionId', () => {
    const value = {
      versionId: 42,
      publishedAtUnix: 1,
      isLatest: true,
      inputs: [
        {
          id: 'test-value',
          contentSchema: {
            title: 'test-value',
            description: 'test-value',
            enum: ['test-value'],
            type: 'string',
          },
        },
      ],
      outputs: [
        {
          id: 'test-value',
          contentSchema: {
            title: 'test-value',
            description: 'test-value',
            enum: ['test-value'],
            type: 'string',
          },
        },
      ],
    } as unknown;
    expect(() => templateVersionRequest.jsonOrThrow(value)).toThrow();
  });
});
