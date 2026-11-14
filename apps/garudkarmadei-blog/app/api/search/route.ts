import { createGET } from '@sayakm/blog-theme/routes/search';
import { blogSource } from '@/lib/source';

export const revalidate = false;
export const GET = createGET(blogSource);
