import { describe, it, expect } from '@jest/globals';
import {
  templateSummary,
  templateSummaryRequest,
  templateSummaryResponse,
} from '../../../../src/api/types/TemplateSummary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateSummary', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      versions: [
        {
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
        },
      ],
      hasMoreVersions: true,
    } as never;
    const wire = templateSummaryRequest.jsonOrThrow(value);
    const roundTripped = templateSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      versions: [
        {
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
        },
      ],
      hasMoreVersions: true,
    } as never;
    const wire = templateSummaryRequest.jsonOrThrow(value);
    const roundTripped = templateSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      description: 'test-value',
      versions: [
        {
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
        },
      ],
      hasMoreVersions: true,
    } as unknown;
    expect(() => templateSummaryRequest.jsonOrThrow(value)).toThrow();
  });
});
