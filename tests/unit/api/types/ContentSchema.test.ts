import { describe, it, expect } from '@jest/globals';
import {
  contentSchema,
  contentSchemaRequest,
  contentSchemaResponse,
} from '../../../../src/api/types/ContentSchema';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ContentSchema', () => {
  it('accepts branch: StringSchema', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      enum: ['test-value'],
      type: 'string',
    } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: NumberSchema', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      enum: [1],
      type: 'number',
    } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: IntegerSchema', () => {
    const value = { title: 'test-value', description: 'test-value', type: 'integer' } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: BooleanSchema', () => {
    const value = { title: 'test-value', description: 'test-value', type: 'boolean' } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ImageSchema', () => {
    const value = { title: 'test-value', description: 'test-value', type: 'image' } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: VideoSchema', () => {
    const value = { title: 'test-value', description: 'test-value', type: 'video' } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AudioSchema', () => {
    const value = { title: 'test-value', description: 'test-value', type: 'audio' } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: VoiceSchema', () => {
    const value = { title: 'test-value', description: 'test-value', type: 'voice' } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ObjectSchema', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      properties: {
        key: {
          title: 'test-value',
          description: 'test-value',
          enum: ['test-value'],
          type: 'string',
        },
      },
      required: ['test-value'],
      type: 'object',
    } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ArraySchema', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      items: {
        title: 'test-value',
        description: 'test-value',
        enum: ['test-value'],
        type: 'string',
      },
      type: 'array',
    } as never;
    expect(() =>
      contentSchemaResponse.parseOrThrow(contentSchemaRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
