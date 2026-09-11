"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../../../lib/supabase/server";
import type { Article } from "../../../../lib/articles/types";

export async function saveArticle(article: Article, isNew: boolean) {
  const supabase = await createClient();

  if (isNew) {
    const { error } = await supabase.from("articles").insert({
      slug: article.slug,
      title: article.title,
      summary: article.summary,
      author: article.author,
      cover_image: article.cover_image,
      content: article.content,
    });
    if (error) {
      return { success: false, message: error.message };
    }
  } else {
    const { error } = await supabase
      .from("articles")
      .update({
        title: article.title,
        summary: article.summary,
        author: article.author,
        cover_image: article.cover_image,
        content: article.content,
        updated_at: new Date().toISOString(),
      })
      .eq("slug", article.slug);
    if (error) {
      return { success: false, message: error.message };
    }
  }

  revalidatePath("/article");
  revalidatePath(`/article/${article.slug}`);
  revalidatePath("/admin/article");
  return { success: true, message: "Artikel berhasil disimpan." };
}

export async function deleteArticle(slug: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("articles").delete().eq("slug", slug);

  if (error) {
    return { success: false, message: error.message };
  }

  revalidatePath("/article");
  revalidatePath("/admin/article");
  return { success: true, message: "Artikel berhasil dihapus." };
}
