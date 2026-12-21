import { describe, it, expect } from '@jest/globals';
import {
  templateListResponse,
  templateListResponseRequest,
  templateListResponseResponse,
} from '../../../../src/api/types/TemplateListResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateListResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      templates: [
        {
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
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = templateListResponseRequest.jsonOrThrow(value);
    const roundTripped = templateListResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      templates: [
        {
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
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = templateListResponseRequest.jsonOrThrow(value);
    const roundTripped = templateListResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
