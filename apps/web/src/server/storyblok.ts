import { createServerFn } from '@tanstack/react-start';
import * as z from 'zod';

import { apiClient } from '@/lib/storyblok';

export const fetchStory = createServerFn({ method: 'GET' })
  .validator(
    z.object({
      slug: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    // In dev mode, fetch draft version for real-time visual editing
    const version = process.env.NODE_ENV === 'development' ? 'draft' : 'published';

    try {
      const { data: storyData, error } = await apiClient.stories.get(data.slug, {
        query: {
          version,
          resolve_relations: 'blogPost.author',
        },
      });

      if (error) {
        throw error;
      }

      return storyData?.story as any;
    } catch (error) {
      throw new Error(
        `Storyblok fetch error: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  });

export const fetchBlogPosts = createServerFn({ method: 'GET' }).handler(async () => {
  const version = process.env.NODE_ENV === 'development' ? 'draft' : 'published';

  try {
    const { data, error } = await apiClient.stories.list({
      query: {
        version,
        starts_with: 'articles',
        content_type: 'blogPost',
        resolve_relations: 'blogPost.author',
      },
    });

    if (error) {
      throw error;
    }

    return (data?.stories ?? []) as any;
  } catch (error) {
    throw new Error(
      `Storyblok fetch error: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
});
