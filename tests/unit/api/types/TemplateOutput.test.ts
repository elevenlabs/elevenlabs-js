import { describe, it, expect } from '@jest/globals';
import {
  templateOutput,
  templateOutputRequest,
  templateOutputResponse,
} from '../../../../src/api/types/TemplateOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TemplateOutput', () => {
  it('accepts branch: TemplateImageOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
      type: 'image',
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateVideoOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
      type: 'video',
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateAudioOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
      type: 'audio',
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateStringOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      type: 'string',
      content: 'test-value',
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateIntegerOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      type: 'integer',
      content: 1,
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateNumberOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      type: 'number',
      content: 1,
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateBooleanOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      type: 'boolean',
      content: true,
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateArrayOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      type: 'array',
      content: [
        {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TemplateObjectOutput', () => {
    const value = {
      id: 'test-value',
      status: 'pending',
      failureReason: 'timeout',
      errorMessage: 'test-value',
      type: 'object',
      content: {
        key: {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
      },
    } as never;
    expect(() =>
      templateOutputResponse.parseOrThrow(templateOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
