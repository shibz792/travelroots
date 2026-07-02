import { BlogPostForm } from "@/components/admin/BlogPostForm";

export const metadata = { title: "Add Blog Post" };

export default function NewBlogPostPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground">Add a New Blog Post</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Share travel tips, destination guides or planning advice.
      </p>
      <div className="mt-6">
        <BlogPostForm />
      </div>
    </div>
  );
}
