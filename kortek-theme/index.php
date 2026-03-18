<?php
/**
 * Main fallback template
 */
get_header(); ?>

<main class="py-32 container mx-auto px-6">
    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
        <article class="prose prose-invert max-w-none">
            <h1 class="text-4xl font-heading font-bold mb-8"><?php the_title(); ?></h1>
            <div class="text-white/70">
                <?php the_content(); ?>
            </div>
        </article>
    <?php endwhile; endif; ?>
</main>

<?php get_footer(); ?>
