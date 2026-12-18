import { createApiClient } from '@storyblok/api-client';
import { defineStoryblokBlocks } from '@storyblok/react';

import Author from '@/components/storyblok/Author';
import BlogPost from '@/components/storyblok/BlogPost';
import { env } from '@/env';

export const apiClient = createApiClient({
  accessToken: env.VITE_STORYBLOK_DELIVERY_API_TOKEN,
  region: 'eu',
  inlineRelations: true,
  inlineLinks: true,
});

export const { StoryblokBlock } = defineStoryblokBlocks(() => ({
  components: {
    blogPost: BlogPost,
    author: Author,
  },
}));
