import type { StoryblokBlockComponentProps } from '@storyblok/react';

type AuthorBlock = {
  name?: string;
  bio?: string;
  avatar?: {
    filename?: string;
  };
};

export default function Author({ block, editable }: StoryblokBlockComponentProps<AuthorBlock>) {
  return (
    <div {...editable} className="flex items-center gap-4">
      {block.avatar?.filename && (
        <img
          src={block.avatar.filename}
          alt={block.name}
          className="h-12 w-12 rounded-full object-cover"
        />
      )}
      <div>
        <h3 className="font-semibold">{block.name}</h3>
        {block.bio && (
          <div
            className="text-sm text-muted-foreground"
            dangerouslySetInnerHTML={{ __html: block.bio }}
          />
        )}
      </div>
    </div>
  );
}
