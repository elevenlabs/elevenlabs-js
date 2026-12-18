import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { UsersClient } from '../../../../../../../../src/api/resources/agents/resources/users/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('UsersClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            users: [
              {
                user_id: 'test-value',
                last_contact_unix_secs: 1,
                first_contact_unix_secs: 1,
                conversation_count: 1,
                last_contact_agent_id: 'test-value',
                last_contact_conversation_id: 'test-value',
                last_contact_agent_name: 'test-value',
                sentiment: {
                  scored_conversation_count: 1,
                  positive_count: 1,
                  neutral_count: 1,
                  negative_count: 1,
                  average_sentiment_score: 1,
                  average_frustration_score: 1,
                  recent_scored_conversation_count: 1,
                  recent_positive_count: 1,
                  recent_neutral_count: 1,
                  recent_negative_count: 1,
                  recent_average_sentiment_score: 1,
                  recent_average_frustration_score: 1,
                },
                most_frustrated_conversations: [
                  {
                    conversation_id: 'test-value',
                    agent_id: 'test-value',
                    start_time_unix_secs: 1,
                    overall_label: 'positive',
                    overall_sentiment_score: 1,
                    overall_frustration_score: 1,
                  },
                ],
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new UsersClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      agentId: 'test-value',
      branchId: 'test-value',
      callStartBeforeUnix: 1,
      callStartAfterUnix: 1,
      search: 'test-value',
      pageSize: 1,
      sortBy: 'last_contact_unix_secs',
      sortDirection: 'asc',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('call_start_before_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('call_start_after_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('last_contact_unix_secs');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      users: [
        {
          userId: 'test-value',
          lastContactUnixSecs: 1,
          firstContactUnixSecs: 1,
          conversationCount: 1,
          lastContactAgentId: 'test-value',
          lastContactConversationId: 'test-value',
          lastContactAgentName: 'test-value',
          sentiment: {
            scoredConversationCount: 1,
            positiveCount: 1,
            neutralCount: 1,
            negativeCount: 1,
            averageSentimentScore: 1,
            averageFrustrationScore: 1,
            recentScoredConversationCount: 1,
            recentPositiveCount: 1,
            recentNeutralCount: 1,
            recentNegativeCount: 1,
            recentAverageSentimentScore: 1,
            recentAverageFrustrationScore: 1,
          },
          mostFrustratedConversations: [
            {
              conversationId: 'test-value',
              agentId: 'test-value',
              startTimeUnixSecs: 1,
              overallLabel: 'positive',
              overallSentimentScore: 1,
              overallFrustrationScore: 1,
            },
          ],
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new UsersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        agentId: 'test-value',
        branchId: 'test-value',
        callStartBeforeUnix: 1,
        callStartAfterUnix: 1,
        search: 'test-value',
        pageSize: 1,
        sortBy: 'last_contact_unix_secs',
        sortDirection: 'asc',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        agentId: 'test-value',
        branchId: 'test-value',
        callStartBeforeUnix: 1,
        callStartAfterUnix: 1,
        search: 'test-value',
        pageSize: 1,
        sortBy: 'last_contact_unix_secs',
        sortDirection: 'asc',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
