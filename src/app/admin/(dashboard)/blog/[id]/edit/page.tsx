import { notFound } from "next/navigation";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { getBlogPostById } from "@/lib/queries";
import { deleteBlogPost } from "@/app/admin/(dashboard)/blog/actions";

export const metadata = { title: "Edit Blog Post" };

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getBlogPostById(id);
  if (!post) notFound();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Edit Blog Post</h1>
          <p className="mt-1 text-sm text-muted-foreground">{post.title}</p>
        </div>
        <DeleteButton
          action={deleteBlogPost.bind(null, id)}
          confirmMessage={`Delete "${post.title}"? This cannot be undone.`}
        />
      </div>
      <div className="mt-6">
        <BlogPostForm post={post} id={id} />
      </div>
    </div>
  );
}
