import { describe, it, expect } from '@jest/globals';
import {
  oTelTracePayload,
  oTelTracePayloadRequest,
  oTelTracePayloadResponse,
} from '../../../../src/api/types/OTelTracePayload';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OTelTracePayload', () => {
  it('round-trips fully populated', () => {
    const value = {
      resourceSpans: [
        {
          resource: { attributes: [{ key: 'test-value', value: { key: 'test-value' } }] },
          scopeSpans: [
            {
              scope: { name: 'test-value', version: 'test-value' },
              spans: [
                {
                  traceId: 'test-value',
                  spanId: 'test-value',
                  parentSpanId: 'test-value',
                  name: 'test-value',
                  kind: 1,
                  startTimeUnixNano: 'test-value',
                  endTimeUnixNano: 'test-value',
                  attributes: [{ key: 'test-value', value: { key: 'test-value' } }],
                  status: { code: 1, message: 'test-value' },
                },
              ],
            },
          ],
        },
      ],
    } as never;
    const wire = oTelTracePayloadRequest.jsonOrThrow(value);
    const roundTripped = oTelTracePayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
