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
import { ProjectsClient } from '../../../../../../../../src/api/resources/studio/resources/projects/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ProjectsClient (wire)', () => {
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
            projects: [
              {
                project_id: 'test-value',
                name: 'test-value',
                create_date_unix: 1,
                created_by_user_id: 'test-value',
                default_title_voice_ref_id: 'test-value',
                default_paragraph_voice_ref_id: 'test-value',
                default_model_id: 'test-value',
                last_conversion_date_unix: 1,
                can_be_downloaded: true,
                title: 'test-value',
                author: 'test-value',
                description: 'test-value',
                genres: ['test-value'],
                cover_image_url: 'test-value',
                target_audience: 'children',
                language: 'test-value',
                content_type: 'test-value',
                original_publication_date: 'test-value',
                mature_content: true,
                isbn_number: 'test-value',
                volume_normalization: true,
                state: 'creating',
                access_level: 'admin',
                fiction: 'fiction',
                quality_check_on: true,
                quality_check_on_when_bulk_convert: true,
                creation_meta: { creation_progress: 1, status: 'draft', type: 'blank' },
                source_type: 'blank',
                chapters_enabled: true,
                captions_enabled: true,
                caption_style: {
                  text_font: 'test-value',
                  text_scale: 1,
                  text_color: 'test-value',
                  background_enabled: true,
                  background_color: 'test-value',
                  background_opacity: 1,
                  background_blur: 1,
                  background_border_radius: 1,
                  word_highlights_enabled: true,
                  word_highlights_color: 'test-value',
                  word_highlights_background_color: 'test-value',
                  word_highlights_opacity: 1,
                  word_highlights_border_radius: 1,
                  word_highlights_blur: 1,
                  cursor_enabled: true,
                  width_pct: 1,
                  auto_break_enabled: true,
                  max_lines_per_section: 1,
                  max_words_per_line: 1,
                },
                caption_style_template_overrides: {
                  key: {
                    text_font: 'test-value',
                    text_scale: 1,
                    text_color: 'test-value',
                    background_enabled: true,
                    background_color: 'test-value',
                    background_opacity: 1,
                    background_blur: 1,
                    background_border_radius: 1,
                    word_highlights_enabled: true,
                    word_highlights_color: 'test-value',
                    word_highlights_background_color: 'test-value',
                    word_highlights_opacity: 1,
                    word_highlights_border_radius: 1,
                    word_highlights_blur: 1,
                    cursor_enabled: true,
                    width_pct: 1,
                    auto_break_enabled: true,
                    max_lines_per_section: 1,
                    max_words_per_line: 1,
                  },
                },
                public_share_id: 'test-value',
                aspect_ratio: '16:9',
                agent_settings: {},
                default_title_voice_id: 'test-value',
                default_paragraph_voice_id: 'test-value',
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      projects: [
        {
          projectId: 'test-value',
          name: 'test-value',
          createDateUnix: 1,
          createdByUserId: 'test-value',
          defaultTitleVoiceRefId: 'test-value',
          defaultParagraphVoiceRefId: 'test-value',
          defaultModelId: 'test-value',
          lastConversionDateUnix: 1,
          canBeDownloaded: true,
          title: 'test-value',
          author: 'test-value',
          description: 'test-value',
          genres: ['test-value'],
          coverImageUrl: 'test-value',
          targetAudience: 'children',
          language: 'test-value',
          contentType: 'test-value',
          originalPublicationDate: 'test-value',
          matureContent: true,
          isbnNumber: 'test-value',
          volumeNormalization: true,
          state: 'creating',
          accessLevel: 'admin',
          fiction: 'fiction',
          qualityCheckOn: true,
          qualityCheckOnWhenBulkConvert: true,
          creationMeta: { creationProgress: 1, status: 'draft', type: 'blank' },
          sourceType: 'blank',
          chaptersEnabled: true,
          captionsEnabled: true,
          captionStyle: {
            textFont: 'test-value',
            textScale: 1,
            textColor: 'test-value',
            backgroundEnabled: true,
            backgroundColor: 'test-value',
            backgroundOpacity: 1,
            backgroundBlur: 1,
            backgroundBorderRadius: 1,
            wordHighlightsEnabled: true,
            wordHighlightsColor: 'test-value',
            wordHighlightsBackgroundColor: 'test-value',
            wordHighlightsOpacity: 1,
            wordHighlightsBorderRadius: 1,
            wordHighlightsBlur: 1,
            cursorEnabled: true,
            widthPct: 1,
            autoBreakEnabled: true,
            maxLinesPerSection: 1,
            maxWordsPerLine: 1,
          },
          captionStyleTemplateOverrides: {
            key: {
              textFont: 'test-value',
              textScale: 1,
              textColor: 'test-value',
              backgroundEnabled: true,
              backgroundColor: 'test-value',
              backgroundOpacity: 1,
              backgroundBlur: 1,
              backgroundBorderRadius: 1,
              wordHighlightsEnabled: true,
              wordHighlightsColor: 'test-value',
              wordHighlightsBackgroundColor: 'test-value',
              wordHighlightsOpacity: 1,
              wordHighlightsBorderRadius: 1,
              wordHighlightsBlur: 1,
              cursorEnabled: true,
              widthPct: 1,
              autoBreakEnabled: true,
              maxLinesPerSection: 1,
              maxWordsPerLine: 1,
            },
          },
          publicShareId: 'test-value',
          aspectRatio: '16:9',
          agentSettings: {},
          defaultTitleVoiceId: 'test-value',
          defaultParagraphVoiceId: 'test-value',
        },
      ],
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

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            project: {
              project_id: 'test-value',
              name: 'test-value',
              create_date_unix: 1,
              created_by_user_id: 'test-value',
              default_title_voice_ref_id: 'test-value',
              default_paragraph_voice_ref_id: 'test-value',
              default_model_id: 'test-value',
              last_conversion_date_unix: 1,
              can_be_downloaded: true,
              title: 'test-value',
              author: 'test-value',
              description: 'test-value',
              genres: ['test-value'],
              cover_image_url: 'test-value',
              target_audience: 'children',
              language: 'test-value',
              content_type: 'test-value',
              original_publication_date: 'test-value',
              mature_content: true,
              isbn_number: 'test-value',
              volume_normalization: true,
              state: 'creating',
              access_level: 'admin',
              fiction: 'fiction',
              quality_check_on: true,
              quality_check_on_when_bulk_convert: true,
              creation_meta: { creation_progress: 1, status: 'draft', type: 'blank' },
              source_type: 'blank',
              chapters_enabled: true,
              captions_enabled: true,
              caption_style: {
                text_font: 'test-value',
                text_scale: 1,
                text_color: 'test-value',
                background_enabled: true,
                background_color: 'test-value',
                background_opacity: 1,
                background_blur: 1,
                background_border_radius: 1,
                word_highlights_enabled: true,
                word_highlights_color: 'test-value',
                word_highlights_background_color: 'test-value',
                word_highlights_opacity: 1,
                word_highlights_border_radius: 1,
                word_highlights_blur: 1,
                cursor_enabled: true,
                width_pct: 1,
                auto_break_enabled: true,
                max_lines_per_section: 1,
                max_words_per_line: 1,
              },
              caption_style_template_overrides: {
                key: {
                  text_font: 'test-value',
                  text_scale: 1,
                  text_color: 'test-value',
                  background_enabled: true,
                  background_color: 'test-value',
                  background_opacity: 1,
                  background_blur: 1,
                  background_border_radius: 1,
                  word_highlights_enabled: true,
                  word_highlights_color: 'test-value',
                  word_highlights_background_color: 'test-value',
                  word_highlights_opacity: 1,
                  word_highlights_border_radius: 1,
                  word_highlights_blur: 1,
                  cursor_enabled: true,
                  width_pct: 1,
                  auto_break_enabled: true,
                  max_lines_per_section: 1,
                  max_words_per_line: 1,
                },
              },
              public_share_id: 'test-value',
              aspect_ratio: '16:9',
              agent_settings: {},
              default_title_voice_id: 'test-value',
              default_paragraph_voice_id: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      defaultModelId: 'test-value',
      fromUrl: 'test-value',
      fromDocument: new ArrayBuffer(0),
      fromContentJson: 'test-value',
      qualityPreset: 'standard',
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      acxVolumeNormalization: true,
      volumeNormalization: true,
      pronunciationDictionaryLocators: ['test-value'],
      callbackUrl: 'test-value',
      fiction: 'fiction',
      applyTextNormalization: 'auto',
      autoConvert: true,
      autoAssignVoices: true,
      sourceType: 'blank',
      voiceSettings: ['test-value'],
      createPublishingRead: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.get('default_title_voice_id')).toBe(String('test-value'));
    expect(formData.get('default_paragraph_voice_id')).toBe(String('test-value'));
    expect(formData.get('default_model_id')).toBe(String('test-value'));
    expect(formData.get('from_url')).toBe(String('test-value'));
    expect(formData.get('from_document')).toBeInstanceOf(Blob);
    expect(formData.get('from_content_json')).toBe(String('test-value'));
    expect(formData.get('title')).toBe(String('test-value'));
    expect(formData.get('author')).toBe(String('test-value'));
    expect(formData.get('description')).toBe(String('test-value'));
    expect(formData.get('language')).toBe(String('test-value'));
    expect(formData.get('content_type')).toBe(String('test-value'));
    expect(formData.get('original_publication_date')).toBe(String('test-value'));
    expect(formData.get('mature_content')).toBe(String(true));
    expect(formData.get('isbn_number')).toBe(String('test-value'));
    expect(formData.get('acx_volume_normalization')).toBe(String(true));
    expect(formData.get('volume_normalization')).toBe(String(true));
    expect(formData.get('callback_url')).toBe(String('test-value'));
    expect(formData.get('auto_convert')).toBe(String(true));
    expect(formData.get('auto_assign_voices')).toBe(String(true));
    expect(formData.get('create_publishing_read')).toBe(String(true));
    expect(result).toEqual({
      project: {
        projectId: 'test-value',
        name: 'test-value',
        createDateUnix: 1,
        createdByUserId: 'test-value',
        defaultTitleVoiceRefId: 'test-value',
        defaultParagraphVoiceRefId: 'test-value',
        defaultModelId: 'test-value',
        lastConversionDateUnix: 1,
        canBeDownloaded: true,
        title: 'test-value',
        author: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        coverImageUrl: 'test-value',
        targetAudience: 'children',
        language: 'test-value',
        contentType: 'test-value',
        originalPublicationDate: 'test-value',
        matureContent: true,
        isbnNumber: 'test-value',
        volumeNormalization: true,
        state: 'creating',
        accessLevel: 'admin',
        fiction: 'fiction',
        qualityCheckOn: true,
        qualityCheckOnWhenBulkConvert: true,
        creationMeta: { creationProgress: 1, status: 'draft', type: 'blank' },
        sourceType: 'blank',
        chaptersEnabled: true,
        captionsEnabled: true,
        captionStyle: {
          textFont: 'test-value',
          textScale: 1,
          textColor: 'test-value',
          backgroundEnabled: true,
          backgroundColor: 'test-value',
          backgroundOpacity: 1,
          backgroundBlur: 1,
          backgroundBorderRadius: 1,
          wordHighlightsEnabled: true,
          wordHighlightsColor: 'test-value',
          wordHighlightsBackgroundColor: 'test-value',
          wordHighlightsOpacity: 1,
          wordHighlightsBorderRadius: 1,
          wordHighlightsBlur: 1,
          cursorEnabled: true,
          widthPct: 1,
          autoBreakEnabled: true,
          maxLinesPerSection: 1,
          maxWordsPerLine: 1,
        },
        captionStyleTemplateOverrides: {
          key: {
            textFont: 'test-value',
            textScale: 1,
            textColor: 'test-value',
            backgroundEnabled: true,
            backgroundColor: 'test-value',
            backgroundOpacity: 1,
            backgroundBlur: 1,
            backgroundBorderRadius: 1,
            wordHighlightsEnabled: true,
            wordHighlightsColor: 'test-value',
            wordHighlightsBackgroundColor: 'test-value',
            wordHighlightsOpacity: 1,
            wordHighlightsBorderRadius: 1,
            wordHighlightsBlur: 1,
            cursorEnabled: true,
            widthPct: 1,
            autoBreakEnabled: true,
            maxLinesPerSection: 1,
            maxWordsPerLine: 1,
          },
        },
        publicShareId: 'test-value',
        aspectRatio: '16:9',
        agentSettings: {},
        defaultTitleVoiceId: 'test-value',
        defaultParagraphVoiceId: 'test-value',
      },
    });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        defaultTitleVoiceId: 'test-value',
        defaultParagraphVoiceId: 'test-value',
        defaultModelId: 'test-value',
        fromUrl: 'test-value',
        fromDocument: new ArrayBuffer(0),
        fromContentJson: 'test-value',
        qualityPreset: 'standard',
        title: 'test-value',
        author: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        targetAudience: 'children',
        language: 'test-value',
        contentType: 'test-value',
        originalPublicationDate: 'test-value',
        matureContent: true,
        isbnNumber: 'test-value',
        acxVolumeNormalization: true,
        volumeNormalization: true,
        pronunciationDictionaryLocators: ['test-value'],
        callbackUrl: 'test-value',
        fiction: 'fiction',
        applyTextNormalization: 'auto',
        autoConvert: true,
        autoAssignVoices: true,
        sourceType: 'blank',
        voiceSettings: ['test-value'],
        createPublishingRead: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        defaultTitleVoiceId: 'test-value',
        defaultParagraphVoiceId: 'test-value',
        defaultModelId: 'test-value',
        fromUrl: 'test-value',
        fromDocument: new ArrayBuffer(0),
        fromContentJson: 'test-value',
        qualityPreset: 'standard',
        title: 'test-value',
        author: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        targetAudience: 'children',
        language: 'test-value',
        contentType: 'test-value',
        originalPublicationDate: 'test-value',
        matureContent: true,
        isbnNumber: 'test-value',
        acxVolumeNormalization: true,
        volumeNormalization: true,
        pronunciationDictionaryLocators: ['test-value'],
        callbackUrl: 'test-value',
        fiction: 'fiction',
        applyTextNormalization: 'auto',
        autoConvert: true,
        autoAssignVoices: true,
        sourceType: 'blank',
        voiceSettings: ['test-value'],
        createPublishingRead: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            project_id: 'test-value',
            name: 'test-value',
            create_date_unix: 1,
            created_by_user_id: 'test-value',
            default_title_voice_ref_id: 'test-value',
            default_paragraph_voice_ref_id: 'test-value',
            default_model_id: 'test-value',
            last_conversion_date_unix: 1,
            can_be_downloaded: true,
            title: 'test-value',
            author: 'test-value',
            description: 'test-value',
            genres: ['test-value'],
            cover_image_url: 'test-value',
            target_audience: 'children',
            language: 'test-value',
            content_type: 'test-value',
            original_publication_date: 'test-value',
            mature_content: true,
            isbn_number: 'test-value',
            volume_normalization: true,
            state: 'creating',
            access_level: 'admin',
            fiction: 'fiction',
            quality_check_on: true,
            quality_check_on_when_bulk_convert: true,
            creation_meta: { creation_progress: 1, status: 'draft', type: 'blank' },
            source_type: 'blank',
            chapters_enabled: true,
            captions_enabled: true,
            caption_style: {
              template: { key: 'test-value', label: 'test-value', requires_high_fps: true },
              text_font: 'test-value',
              text_scale: 1,
              text_color: 'test-value',
              text_align: 'start',
              text_style: 'normal',
              text_weight: 'normal',
              text_transform: 'none',
              text_blend_mode: 'normal',
              text_shadow: {
                enabled: true,
                color: 'test-value',
                opacity: 1,
                blur: 1,
                offset_x: 1,
                offset_y: 1,
              },
              text_outline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
              background_enabled: true,
              background_color: 'test-value',
              background_opacity: 1,
              background_blur: 1,
              background_border_radius: 1,
              word_highlights_enabled: true,
              word_highlights_color: 'test-value',
              word_highlights_background_color: 'test-value',
              word_highlights_opacity: 1,
              word_highlights_border_radius: 1,
              word_highlights_blur: 1,
              section_animation: { enter_type: 'none', exit_type: 'none' },
              word_animation: { enter_type: 'none', exit_type: 'none' },
              character_animation: { enter_type: 'none', exit_type: 'none' },
              cursor_enabled: true,
              width_pct: 1,
              horizontal_placement: { align: 'left', translate_pct: 1 },
              vertical_placement: { align: 'top', translate_pct: 1 },
              auto_break_enabled: true,
              max_lines_per_section: 1,
              max_words_per_line: 1,
            },
            caption_style_template_overrides: {
              key: {
                template: { key: 'test-value', label: 'test-value', requires_high_fps: true },
                text_font: 'test-value',
                text_scale: 1,
                text_color: 'test-value',
                text_align: 'start',
                text_style: 'normal',
                text_weight: 'normal',
                text_transform: 'none',
                text_blend_mode: 'normal',
                text_shadow: {
                  enabled: true,
                  color: 'test-value',
                  opacity: 1,
                  blur: 1,
                  offset_x: 1,
                  offset_y: 1,
                },
                text_outline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
                background_enabled: true,
                background_color: 'test-value',
                background_opacity: 1,
                background_blur: 1,
                background_border_radius: 1,
                word_highlights_enabled: true,
                word_highlights_color: 'test-value',
                word_highlights_background_color: 'test-value',
                word_highlights_opacity: 1,
                word_highlights_border_radius: 1,
                word_highlights_blur: 1,
                section_animation: { enter_type: 'none', exit_type: 'none' },
                word_animation: { enter_type: 'none', exit_type: 'none' },
                character_animation: { enter_type: 'none', exit_type: 'none' },
                cursor_enabled: true,
                width_pct: 1,
                horizontal_placement: { align: 'left', translate_pct: 1 },
                vertical_placement: { align: 'top', translate_pct: 1 },
                auto_break_enabled: true,
                max_lines_per_section: 1,
                max_words_per_line: 1,
              },
            },
            public_share_id: 'test-value',
            aspect_ratio: '16:9',
            agent_settings: { tool_settings: { key: { skip_confirmation: true } } },
            quality_preset: 'standard',
            chapters: [
              {
                chapter_id: 'test-value',
                name: 'test-value',
                last_conversion_date_unix: 1,
                conversion_progress: 1,
                can_be_downloaded: true,
                state: 'default',
                has_video: true,
                has_visual_content: true,
                voice_ids: ['test-value'],
                statistics: {
                  characters_unconverted: 1,
                  characters_converted: 1,
                  paragraphs_converted: 1,
                  paragraphs_unconverted: 1,
                  credits_needed_to_convert: 1,
                },
                last_conversion_error: 'test-value',
              },
            ],
            pronunciation_dictionary_versions: [
              {
                version_id: 'test-value',
                version_rules_num: 1,
                pronunciation_dictionary_id: 'test-value',
                dictionary_name: 'test-value',
                version_name: 'test-value',
                permission_on_resource: 'admin',
                created_by: 'test-value',
                creation_time_unix: 1,
                archived_time_unix: 1,
              },
            ],
            pronunciation_dictionary_locators: [
              { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
            ],
            apply_text_normalization: 'auto',
            experimental: { key: {} },
            assets: [
              {
                video_id: 'test-value',
                filename: 'test-value',
                signed_url: 'test-value',
                signed_preview_url: 'test-value',
                offset_ms: 1,
                duration_ms: 1,
                volume_gain_db: 1,
                muted: true,
                fade_in_ms: 1,
                fade_out_ms: 1,
                width: 1,
                height: 1,
                codec: 'test-value',
                order: 'test-value',
                created_at_ms: 1,
                updated_at_ms: 1,
                error: 'test-value',
                thumbnail_interval_seconds: 1,
                thumbnail_size: [1],
                thumbnail_sheets: [
                  { start_thumbnail_index: 1, thumbnail_count: 1, signed_cloud_url: 'test-value' },
                ],
                start_time_ms: 1,
                end_time_ms: 1,
                asset_preview_signed_url: 'test-value',
                source_video_id: 'test-value',
                source_asset_id: 'test-value',
                source_platform_asset_id: 'test-value',
                speech_imported: true,
                audio_track_ready: true,
                export_format_ready: true,
                current_snapshot_id: 'test-value',
                playback_speed: 1,
                opacity: 0,
                track_id: 'test-value',
                preview_job_progress: 1,
                import_speech_progress: 1,
                type: 'video',
              },
            ],
            voices: [
              {
                project_voice_ref_id: 'test-value',
                voice_id: 'test-value',
                alias: 'test-value',
                stability: 1,
                similarity_boost: 1,
                style: 1,
                is_pinned: true,
                use_speaker_boost: true,
                volume_gain: 1,
                speed: 1,
              },
            ],
            base_voices: [
              {
                voice_id: 'test-value',
                name: 'test-value',
                samples: [
                  {
                    sample_id: 'test-value',
                    file_name: 'test-value',
                    mime_type: 'test-value',
                    size_bytes: 1,
                    hash: 'test-value',
                    duration_secs: 1,
                    remove_background_noise: true,
                    has_isolated_audio: true,
                    has_isolated_audio_preview: true,
                    trim_start: 1,
                    trim_end: 1,
                  },
                ],
                category: 'generated',
                fine_tuning: {
                  is_allowed_to_fine_tune: true,
                  verification_failures: ['test-value'],
                  verification_attempts_count: 1,
                  manual_verification_requested: true,
                  language: 'test-value',
                  progress: { key: 1 },
                  message: { key: 'test-value' },
                  dataset_duration_seconds: 1,
                  slice_ids: ['test-value'],
                  max_verification_attempts: 1,
                  next_max_verification_attempts_reset_unix_ms: 1,
                  finetuning_state: {},
                },
                labels: { key: 'test-value' },
                description: 'test-value',
                preview_url: 'test-value',
                available_for_tiers: ['test-value'],
                settings: {
                  stability: 0,
                  use_speaker_boost: true,
                  similarity_boost: 0,
                  style: 1,
                  speed: 1,
                  clone_strength: 0,
                },
                sharing: {
                  history_item_sample_id: 'test-value',
                  date_unix: 1,
                  whitelisted_emails: ['test-value'],
                  public_owner_id: 'test-value',
                  original_voice_id: 'test-value',
                  financial_rewards_enabled: true,
                  free_users_allowed: true,
                  live_moderation_enabled: true,
                  rate: 1,
                  fiat_rate: 1,
                  notice_period: 1,
                  disable_at_unix: 1,
                  voice_mixing_allowed: true,
                  featured: true,
                  reader_app_enabled: true,
                  image_url: 'test-value',
                  ban_reason: 'test-value',
                  liked_by_count: 1,
                  cloned_by_count: 1,
                  name: 'test-value',
                  description: 'test-value',
                  labels: { key: 'test-value' },
                  review_message: 'test-value',
                  enabled_in_library: true,
                  instagram_username: 'test-value',
                  twitter_username: 'test-value',
                  youtube_username: 'test-value',
                  tiktok_username: 'test-value',
                },
                high_quality_base_model_ids: ['test-value'],
                verified_languages: [
                  {
                    language: 'test-value',
                    model_id: 'test-value',
                    accent: 'test-value',
                    locale: 'test-value',
                    preview_url: 'test-value',
                  },
                ],
                collection_ids: ['test-value'],
                safety_control: 'NONE',
                voice_verification: {
                  requires_verification: true,
                  is_verified: true,
                  verification_failures: ['test-value'],
                  verification_attempts_count: 1,
                  language: 'test-value',
                },
                permission_on_resource: 'test-value',
                is_owner: true,
                is_legacy: true,
                is_mixed: true,
                favorited_at_unix: 1,
                created_at_unix: 1,
                is_bookmarked: true,
                recording_quality: 'studio',
                labelling_status: 'in_review',
                recording_quality_reason: 'test-value',
              },
            ],
            publishing_read: {
              read_id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
              word_count: 1,
              char_count: 1,
              chapters: [
                {
                  chapter_name: 'test-value',
                  word_count: 1,
                  char_count: 1,
                  starting_char_offset: 1,
                  has_parsed_html: true,
                  has_summary: true,
                  duration_seconds: 1,
                  file_number: 'test-value',
                  is_fallback_name: true,
                  chapter_id: 'test-value',
                },
              ],
              title: 'test-value',
              author: 'test-value',
              description: 'test-value',
              article_image_url: 'test-value',
              language: 'test-value',
              locale: 'test-value',
              display_mode: 'text',
              genre: ['Fantasy'],
              fiction: 'test-value',
              content_type: 'test-value',
              original_file_type: 'test-value',
              target_audience: 'children',
              mature_content: true,
              safesearch_adult: true,
              origin: 'test-value',
              publication_date: 'test-value',
              isbn: 'test-value',
              ean: 'test-value',
              legal_terms: {
                terms: 'test-value',
                start_date: 'test-value',
                end_date: 'test-value',
              },
              content_guidelines_terms: {
                terms: 'test-value',
                start_date: 'test-value',
                end_date: 'test-value',
              },
              last_updated_from_project_unix: 1,
              publishing_project_id: 'test-value',
              publishing_state: 'test-value',
              publisher_profile_id: 'test-value',
              quality_score: 1,
              publisher: 'test-value',
              copyright: 'test-value',
              subtitle: 'test-value',
              distribution_territories: ['test-value'],
              edition: 'test-value',
              contributors: [
                {
                  name: 'test-value',
                  role: 'test-value',
                  bio: 'test-value',
                  profile_id: 'test-value',
                },
              ],
              payout_type: 'none',
              list_price: 1,
              currency: 'usd',
              original_audio_project_export_id: 'test-value',
              original_audio_document_id: 'test-value',
              series_id: 'test-value',
              volume: 1,
              published_at_unix: 1,
              read_slug: 'test-value',
              preview_audio_object: {
                voice_id: 'test-value',
                text: 'test-value',
                audio_url: 'test-value',
                hls_manifest_url: 'test-value',
                dash_manifest_url: 'test-value',
                is_auto_generated: true,
                generated_at_unix: 1,
              },
              sample_config: {
                is_sample: true,
                parent_id: 'test-value',
                chapter_ids: ['test-value'],
              },
              review: {
                review_status: 'approved',
                reviewed_at_unix: 1,
                reviewed_by: 'test-value',
                scores_breakdown: { key: 1 },
                rejected_details: 'test-value',
                explanation: 'test-value',
              },
              voice_id: 'test-value',
              can_use_assistant: true,
              is_voice_changer_on: true,
              restricted_to_user_email_domains: ['test-value'],
            },
            default_title_voice_id: 'test-value',
            default_paragraph_voice_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { shareId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('share_id')).toBe('test-value');
    expect(result).toEqual({
      projectId: 'test-value',
      name: 'test-value',
      createDateUnix: 1,
      createdByUserId: 'test-value',
      defaultTitleVoiceRefId: 'test-value',
      defaultParagraphVoiceRefId: 'test-value',
      defaultModelId: 'test-value',
      lastConversionDateUnix: 1,
      canBeDownloaded: true,
      title: 'test-value',
      author: 'test-value',
      description: 'test-value',
      genres: ['test-value'],
      coverImageUrl: 'test-value',
      targetAudience: 'children',
      language: 'test-value',
      contentType: 'test-value',
      originalPublicationDate: 'test-value',
      matureContent: true,
      isbnNumber: 'test-value',
      volumeNormalization: true,
      state: 'creating',
      accessLevel: 'admin',
      fiction: 'fiction',
      qualityCheckOn: true,
      qualityCheckOnWhenBulkConvert: true,
      creationMeta: { creationProgress: 1, status: 'draft', type: 'blank' },
      sourceType: 'blank',
      chaptersEnabled: true,
      captionsEnabled: true,
      captionStyle: {
        template: { key: 'test-value', label: 'test-value', requiresHighFps: true },
        textFont: 'test-value',
        textScale: 1,
        textColor: 'test-value',
        textAlign: 'start',
        textStyle: 'normal',
        textWeight: 'normal',
        textTransform: 'none',
        textBlendMode: 'normal',
        textShadow: {
          enabled: true,
          color: 'test-value',
          opacity: 1,
          blur: 1,
          offsetX: 1,
          offsetY: 1,
        },
        textOutline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
        backgroundEnabled: true,
        backgroundColor: 'test-value',
        backgroundOpacity: 1,
        backgroundBlur: 1,
        backgroundBorderRadius: 1,
        wordHighlightsEnabled: true,
        wordHighlightsColor: 'test-value',
        wordHighlightsBackgroundColor: 'test-value',
        wordHighlightsOpacity: 1,
        wordHighlightsBorderRadius: 1,
        wordHighlightsBlur: 1,
        sectionAnimation: { enterType: 'none', exitType: 'none' },
        wordAnimation: { enterType: 'none', exitType: 'none' },
        characterAnimation: { enterType: 'none', exitType: 'none' },
        cursorEnabled: true,
        widthPct: 1,
        horizontalPlacement: { align: 'left', translatePct: 1 },
        verticalPlacement: { align: 'top', translatePct: 1 },
        autoBreakEnabled: true,
        maxLinesPerSection: 1,
        maxWordsPerLine: 1,
      },
      captionStyleTemplateOverrides: {
        key: {
          template: { key: 'test-value', label: 'test-value', requiresHighFps: true },
          textFont: 'test-value',
          textScale: 1,
          textColor: 'test-value',
          textAlign: 'start',
          textStyle: 'normal',
          textWeight: 'normal',
          textTransform: 'none',
          textBlendMode: 'normal',
          textShadow: {
            enabled: true,
            color: 'test-value',
            opacity: 1,
            blur: 1,
            offsetX: 1,
            offsetY: 1,
          },
          textOutline: { enabled: true, color: 'test-value', opacity: 1, width: 1 },
          backgroundEnabled: true,
          backgroundColor: 'test-value',
          backgroundOpacity: 1,
          backgroundBlur: 1,
          backgroundBorderRadius: 1,
          wordHighlightsEnabled: true,
          wordHighlightsColor: 'test-value',
          wordHighlightsBackgroundColor: 'test-value',
          wordHighlightsOpacity: 1,
          wordHighlightsBorderRadius: 1,
          wordHighlightsBlur: 1,
          sectionAnimation: { enterType: 'none', exitType: 'none' },
          wordAnimation: { enterType: 'none', exitType: 'none' },
          characterAnimation: { enterType: 'none', exitType: 'none' },
          cursorEnabled: true,
          widthPct: 1,
          horizontalPlacement: { align: 'left', translatePct: 1 },
          verticalPlacement: { align: 'top', translatePct: 1 },
          autoBreakEnabled: true,
          maxLinesPerSection: 1,
          maxWordsPerLine: 1,
        },
      },
      publicShareId: 'test-value',
      aspectRatio: '16:9',
      agentSettings: { toolSettings: { key: { skipConfirmation: true } } },
      qualityPreset: 'standard',
      chapters: [
        {
          chapterId: 'test-value',
          name: 'test-value',
          lastConversionDateUnix: 1,
          conversionProgress: 1,
          canBeDownloaded: true,
          state: 'default',
          hasVideo: true,
          hasVisualContent: true,
          voiceIds: ['test-value'],
          statistics: {
            charactersUnconverted: 1,
            charactersConverted: 1,
            paragraphsConverted: 1,
            paragraphsUnconverted: 1,
            creditsNeededToConvert: 1,
          },
          lastConversionError: 'test-value',
        },
      ],
      pronunciationDictionaryVersions: [
        {
          versionId: 'test-value',
          versionRulesNum: 1,
          pronunciationDictionaryId: 'test-value',
          dictionaryName: 'test-value',
          versionName: 'test-value',
          permissionOnResource: 'admin',
          createdBy: 'test-value',
          creationTimeUnix: 1,
          archivedTimeUnix: 1,
        },
      ],
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      applyTextNormalization: 'auto',
      experimental: { key: {} },
      assets: [
        {
          videoId: 'test-value',
          filename: 'test-value',
          signedUrl: 'test-value',
          signedPreviewUrl: 'test-value',
          offsetMs: 1,
          durationMs: 1,
          volumeGainDb: 1,
          muted: true,
          fadeInMs: 1,
          fadeOutMs: 1,
          width: 1,
          height: 1,
          codec: 'test-value',
          order: 'test-value',
          createdAtMs: 1,
          updatedAtMs: 1,
          error: 'test-value',
          thumbnailIntervalSeconds: 1,
          thumbnailSize: [1],
          thumbnailSheets: [
            { startThumbnailIndex: 1, thumbnailCount: 1, signedCloudUrl: 'test-value' },
          ],
          startTimeMs: 1,
          endTimeMs: 1,
          assetPreviewSignedUrl: 'test-value',
          sourceVideoId: 'test-value',
          sourceAssetId: 'test-value',
          sourcePlatformAssetId: 'test-value',
          speechImported: true,
          audioTrackReady: true,
          exportFormatReady: true,
          currentSnapshotId: 'test-value',
          playbackSpeed: 1,
          opacity: 0,
          trackId: 'test-value',
          previewJobProgress: 1,
          importSpeechProgress: 1,
          type: 'video',
        },
      ],
      voices: [
        {
          projectVoiceRefId: 'test-value',
          voiceId: 'test-value',
          alias: 'test-value',
          stability: 1,
          similarityBoost: 1,
          style: 1,
          isPinned: true,
          useSpeakerBoost: true,
          volumeGain: 1,
          speed: 1,
        },
      ],
      baseVoices: [
        {
          voiceId: 'test-value',
          name: 'test-value',
          samples: [
            {
              sampleId: 'test-value',
              fileName: 'test-value',
              mimeType: 'test-value',
              sizeBytes: 1,
              hash: 'test-value',
              durationSecs: 1,
              removeBackgroundNoise: true,
              hasIsolatedAudio: true,
              hasIsolatedAudioPreview: true,
              trimStart: 1,
              trimEnd: 1,
            },
          ],
          category: 'generated',
          fineTuning: {
            isAllowedToFineTune: true,
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            manualVerificationRequested: true,
            language: 'test-value',
            progress: { key: 1 },
            message: { key: 'test-value' },
            datasetDurationSeconds: 1,
            sliceIds: ['test-value'],
            maxVerificationAttempts: 1,
            nextMaxVerificationAttemptsResetUnixMs: 1,
            finetuningState: {},
          },
          labels: { key: 'test-value' },
          description: 'test-value',
          previewUrl: 'test-value',
          availableForTiers: ['test-value'],
          settings: {
            stability: 0,
            useSpeakerBoost: true,
            similarityBoost: 0,
            style: 1,
            speed: 1,
            cloneStrength: 0,
          },
          sharing: {
            historyItemSampleId: 'test-value',
            dateUnix: 1,
            whitelistedEmails: ['test-value'],
            publicOwnerId: 'test-value',
            originalVoiceId: 'test-value',
            financialRewardsEnabled: true,
            freeUsersAllowed: true,
            liveModerationEnabled: true,
            rate: 1,
            fiatRate: 1,
            noticePeriod: 1,
            disableAtUnix: 1,
            voiceMixingAllowed: true,
            featured: true,
            readerAppEnabled: true,
            imageUrl: 'test-value',
            banReason: 'test-value',
            likedByCount: 1,
            clonedByCount: 1,
            name: 'test-value',
            description: 'test-value',
            labels: { key: 'test-value' },
            reviewMessage: 'test-value',
            enabledInLibrary: true,
            instagramUsername: 'test-value',
            twitterUsername: 'test-value',
            youtubeUsername: 'test-value',
            tiktokUsername: 'test-value',
          },
          highQualityBaseModelIds: ['test-value'],
          verifiedLanguages: [
            {
              language: 'test-value',
              modelId: 'test-value',
              accent: 'test-value',
              locale: 'test-value',
              previewUrl: 'test-value',
            },
          ],
          collectionIds: ['test-value'],
          safetyControl: 'NONE',
          voiceVerification: {
            requiresVerification: true,
            isVerified: true,
            verificationFailures: ['test-value'],
            verificationAttemptsCount: 1,
            language: 'test-value',
          },
          permissionOnResource: 'test-value',
          isOwner: true,
          isLegacy: true,
          isMixed: true,
          favoritedAtUnix: 1,
          createdAtUnix: 1,
          isBookmarked: true,
          recordingQuality: 'studio',
          labellingStatus: 'in_review',
          recordingQualityReason: 'test-value',
        },
      ],
      publishingRead: {
        readId: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
        wordCount: 1,
        charCount: 1,
        chapters: [
          {
            chapterName: 'test-value',
            wordCount: 1,
            charCount: 1,
            startingCharOffset: 1,
            hasParsedHtml: true,
            hasSummary: true,
            durationSeconds: 1,
            fileNumber: 'test-value',
            isFallbackName: true,
            chapterId: 'test-value',
          },
        ],
        title: 'test-value',
        author: 'test-value',
        description: 'test-value',
        articleImageUrl: 'test-value',
        language: 'test-value',
        locale: 'test-value',
        displayMode: 'text',
        genre: ['Fantasy'],
        fiction: 'test-value',
        contentType: 'test-value',
        originalFileType: 'test-value',
        targetAudience: 'children',
        matureContent: true,
        safesearchAdult: true,
        origin: 'test-value',
        publicationDate: 'test-value',
        isbn: 'test-value',
        ean: 'test-value',
        legalTerms: { terms: 'test-value', startDate: 'test-value', endDate: 'test-value' },
        contentGuidelinesTerms: {
          terms: 'test-value',
          startDate: 'test-value',
          endDate: 'test-value',
        },
        lastUpdatedFromProjectUnix: 1,
        publishingProjectId: 'test-value',
        publishingState: 'test-value',
        publisherProfileId: 'test-value',
        qualityScore: 1,
        publisher: 'test-value',
        copyright: 'test-value',
        subtitle: 'test-value',
        distributionTerritories: ['test-value'],
        edition: 'test-value',
        contributors: [
          { name: 'test-value', role: 'test-value', bio: 'test-value', profileId: 'test-value' },
        ],
        payoutType: 'none',
        listPrice: 1,
        currency: 'usd',
        originalAudioProjectExportId: 'test-value',
        originalAudioDocumentId: 'test-value',
        seriesId: 'test-value',
        volume: 1,
        publishedAtUnix: 1,
        readSlug: 'test-value',
        previewAudioObject: {
          voiceId: 'test-value',
          text: 'test-value',
          audioUrl: 'test-value',
          hlsManifestUrl: 'test-value',
          dashManifestUrl: 'test-value',
          isAutoGenerated: true,
          generatedAtUnix: 1,
        },
        sampleConfig: { isSample: true, parentId: 'test-value', chapterIds: ['test-value'] },
        review: {
          reviewStatus: 'approved',
          reviewedAtUnix: 1,
          reviewedBy: 'test-value',
          scoresBreakdown: { key: 1 },
          rejectedDetails: 'test-value',
          explanation: 'test-value',
        },
        voiceId: 'test-value',
        canUseAssistant: true,
        isVoiceChangerOn: true,
        restrictedToUserEmailDomains: ['test-value'],
      },
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { shareId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { shareId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            project: {
              project_id: 'test-value',
              name: 'test-value',
              create_date_unix: 1,
              created_by_user_id: 'test-value',
              default_title_voice_ref_id: 'test-value',
              default_paragraph_voice_ref_id: 'test-value',
              default_model_id: 'test-value',
              last_conversion_date_unix: 1,
              can_be_downloaded: true,
              title: 'test-value',
              author: 'test-value',
              description: 'test-value',
              genres: ['test-value'],
              cover_image_url: 'test-value',
              target_audience: 'children',
              language: 'test-value',
              content_type: 'test-value',
              original_publication_date: 'test-value',
              mature_content: true,
              isbn_number: 'test-value',
              volume_normalization: true,
              state: 'creating',
              access_level: 'admin',
              fiction: 'fiction',
              quality_check_on: true,
              quality_check_on_when_bulk_convert: true,
              creation_meta: { creation_progress: 1, status: 'draft', type: 'blank' },
              source_type: 'blank',
              chapters_enabled: true,
              captions_enabled: true,
              caption_style: {
                text_font: 'test-value',
                text_scale: 1,
                text_color: 'test-value',
                background_enabled: true,
                background_color: 'test-value',
                background_opacity: 1,
                background_blur: 1,
                background_border_radius: 1,
                word_highlights_enabled: true,
                word_highlights_color: 'test-value',
                word_highlights_background_color: 'test-value',
                word_highlights_opacity: 1,
                word_highlights_border_radius: 1,
                word_highlights_blur: 1,
                cursor_enabled: true,
                width_pct: 1,
                auto_break_enabled: true,
                max_lines_per_section: 1,
                max_words_per_line: 1,
              },
              caption_style_template_overrides: {
                key: {
                  text_font: 'test-value',
                  text_scale: 1,
                  text_color: 'test-value',
                  background_enabled: true,
                  background_color: 'test-value',
                  background_opacity: 1,
                  background_blur: 1,
                  background_border_radius: 1,
                  word_highlights_enabled: true,
                  word_highlights_color: 'test-value',
                  word_highlights_background_color: 'test-value',
                  word_highlights_opacity: 1,
                  word_highlights_border_radius: 1,
                  word_highlights_blur: 1,
                  cursor_enabled: true,
                  width_pct: 1,
                  auto_break_enabled: true,
                  max_lines_per_section: 1,
                  max_words_per_line: 1,
                },
              },
              public_share_id: 'test-value',
              aspect_ratio: '16:9',
              agent_settings: {},
              default_title_voice_id: 'test-value',
              default_paragraph_voice_id: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      name: 'test-value',
      defaultTitleVoiceId: 'test-value',
      defaultParagraphVoiceId: 'test-value',
      title: 'test-value',
      author: 'test-value',
      isbnNumber: 'test-value',
      volumeNormalization: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      default_title_voice_id: 'test-value',
      default_paragraph_voice_id: 'test-value',
      title: 'test-value',
      author: 'test-value',
      isbn_number: 'test-value',
      volume_normalization: true,
    });
    expect(result).toEqual({
      project: {
        projectId: 'test-value',
        name: 'test-value',
        createDateUnix: 1,
        createdByUserId: 'test-value',
        defaultTitleVoiceRefId: 'test-value',
        defaultParagraphVoiceRefId: 'test-value',
        defaultModelId: 'test-value',
        lastConversionDateUnix: 1,
        canBeDownloaded: true,
        title: 'test-value',
        author: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        coverImageUrl: 'test-value',
        targetAudience: 'children',
        language: 'test-value',
        contentType: 'test-value',
        originalPublicationDate: 'test-value',
        matureContent: true,
        isbnNumber: 'test-value',
        volumeNormalization: true,
        state: 'creating',
        accessLevel: 'admin',
        fiction: 'fiction',
        qualityCheckOn: true,
        qualityCheckOnWhenBulkConvert: true,
        creationMeta: { creationProgress: 1, status: 'draft', type: 'blank' },
        sourceType: 'blank',
        chaptersEnabled: true,
        captionsEnabled: true,
        captionStyle: {
          textFont: 'test-value',
          textScale: 1,
          textColor: 'test-value',
          backgroundEnabled: true,
          backgroundColor: 'test-value',
          backgroundOpacity: 1,
          backgroundBlur: 1,
          backgroundBorderRadius: 1,
          wordHighlightsEnabled: true,
          wordHighlightsColor: 'test-value',
          wordHighlightsBackgroundColor: 'test-value',
          wordHighlightsOpacity: 1,
          wordHighlightsBorderRadius: 1,
          wordHighlightsBlur: 1,
          cursorEnabled: true,
          widthPct: 1,
          autoBreakEnabled: true,
          maxLinesPerSection: 1,
          maxWordsPerLine: 1,
        },
        captionStyleTemplateOverrides: {
          key: {
            textFont: 'test-value',
            textScale: 1,
            textColor: 'test-value',
            backgroundEnabled: true,
            backgroundColor: 'test-value',
            backgroundOpacity: 1,
            backgroundBlur: 1,
            backgroundBorderRadius: 1,
            wordHighlightsEnabled: true,
            wordHighlightsColor: 'test-value',
            wordHighlightsBackgroundColor: 'test-value',
            wordHighlightsOpacity: 1,
            wordHighlightsBorderRadius: 1,
            wordHighlightsBlur: 1,
            cursorEnabled: true,
            widthPct: 1,
            autoBreakEnabled: true,
            maxLinesPerSection: 1,
            maxWordsPerLine: 1,
          },
        },
        publicShareId: 'test-value',
        aspectRatio: '16:9',
        agentSettings: {},
        defaultTitleVoiceId: 'test-value',
        defaultParagraphVoiceId: 'test-value',
      },
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        name: 'test-value',
        defaultTitleVoiceId: 'test-value',
        defaultParagraphVoiceId: 'test-value',
        title: 'test-value',
        author: 'test-value',
        isbnNumber: 'test-value',
        volumeNormalization: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        name: 'test-value',
        defaultTitleVoiceId: 'test-value',
        defaultParagraphVoiceId: 'test-value',
        title: 'test-value',
        author: 'test-value',
        isbnNumber: 'test-value',
        volumeNormalization: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ status: 'test-value' });
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('convert sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.convert('test-value', { regenerateOutdated: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('regenerate_outdated')).toBe('true');
    expect(result).toEqual({ status: 'test-value' });
  });

  it('convert decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.convert('test-value', { regenerateOutdated: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.convert('test-value', { regenerateOutdated: true })).rejects.toMatchObject(
      { body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] } },
    );
  });

  it('getMutedTracks sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ chapter_ids: ['test-value'] }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getMutedTracks('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ chapterIds: ['test-value'] });
  });

  it('getMutedTracks decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ProjectsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getMutedTracks('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getMutedTracks('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
