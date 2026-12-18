import { StoryblokPreview } from '@storyblok/react';
import { createFileRoute } from '@tanstack/react-router';

import { StoryblokBlock } from '@/lib/storyblok';
import { fetchStory } from '@/server/storyblok';

// this is the catch-all route for all pages in Storyblok
export const Route = createFileRoute('/$')({
  loader: async ({ params }) => {
    const slug = params['_splat'] || 'home';
    const initialStory = await fetchStory({
      data: {
        slug,
      },
    });
    return { initialStory };
  },
  component: CMSPage,
});

function CMSPage() {
  const { initialStory } = Route.useLoaderData();

  if (!initialStory?.content) {
    return <div>Story not found</div>;
  }

  return (
    <StoryblokPreview
      story={initialStory}
      bridgeOptions={{ resolveRelations: ['blogPost.author'] }}
      renderContent={(liveStory) =>
        liveStory.content ? <StoryblokBlock block={liveStory.content} /> : null
      }
    />
  );
}
