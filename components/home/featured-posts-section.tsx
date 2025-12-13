"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BlogCard } from "@/components/blog/BlogCard";
import { useBlogPosts, BlogPost } from "@/hooks/use-blog";
import { useTranslation } from "react-i18next";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function FeaturedPostsSection() {
  const { data, isLoading } = useBlogPosts(1, 3);
  const posts = data?.data || [];
  const { t } = useTranslation();

  if (isLoading || posts.length === 0) {
    return null;
  }

  return (
    <section className="mb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">{t('home.latest_blog_title')}</h2>
          <p className="text-muted-foreground text-lg">
            {t('home.latest_blog_description')}
          </p>
        </div>
        <Button variant="outline" className="hidden md:flex group" asChild>
          <Link href="/blog">
            {t('home.view_all_posts')}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {posts.map((post: BlogPost) => (
          <motion.div key={post.id} variants={item} className="h-full">
            <BlogCard post={post} />
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-8 text-center md:hidden">
        <Button variant="outline" className="w-full group" asChild>
          <Link href="/blog">
            {t('home.view_all_posts')}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
