import { StoryblokRichText, type StoryblokBlockComponentProps } from '@storyblok/react';

import { richTextComponents } from './RichTextBlok';

type BlogPostBlock = {
  content?: any;
};

export default function BlogPost({ block, editable }: StoryblokBlockComponentProps<BlogPostBlock>) {
  return (
    <article {...editable} className="prose prose-invert max-w-none">
      {typeof block.content === 'string' ? (
        <div dangerouslySetInnerHTML={{ __html: block.content }} />
      ) : block.content ? (
        <StoryblokRichText document={block.content} components={richTextComponents} />
      ) : null}
    </article>
  );
}
