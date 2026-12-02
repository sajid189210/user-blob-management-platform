import { z } from 'zod';

export const PostStatus = z.enum(['draft', 'published']);

export const CreatePostDto = z.object({
    title: z.string().min(1, 'Enter a post title.'),
    body: z.string().min(1, 'Enter the post content.'),
    tags: z.string().optional(),
    status: PostStatus.optional(),
});

export const UpdatePostDto = z.object({
    title: z.string().min(1, 'Enter a post title.').optional(),
    body: z.string().min(1, 'Enter the post content.').optional(),
    tags: z.string().optional(),
    status: PostStatus.optional(),
});

export type CreatePostDtoType = z.infer<typeof CreatePostDto>;
export type UpdatePostDtoType = z.infer<typeof UpdatePostDto>;
