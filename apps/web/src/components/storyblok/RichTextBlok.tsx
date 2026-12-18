import type {
  StoryblokReactRichTextComponentMap,
  StoryblokReactRichTextProps,
} from '@storyblok/react';

import { StoryblokBlock } from '@/lib/storyblok';

export function RichTextBlok({ attrs }: StoryblokReactRichTextProps<'blok'>) {
  if (!Array.isArray(attrs.body)) {
    return null;
  }

  return attrs.body.map((block, index) => (
    <StoryblokBlock key={block._uid ?? index} block={block} />
  ));
}

export const richTextComponents: StoryblokReactRichTextComponentMap = {
  blok: RichTextBlok,
};
