<footer class="py-12 border-t border-white/5">
    <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-center gap-8">
            <div class="flex items-center space-x-2">
                <div class="w-6 h-6 bg-white/10 rotate-45 flex items-center justify-center">
                    <div class="w-3 h-3 bg-white rotate-45"></div>
                </div>
                <span class="text-xl font-heading font-bold tracking-tighter">KORTEK</span>
            </div>
            <div class="flex flex-wrap justify-center gap-x-12 gap-y-4 text-[10px] uppercase tracking-widest text-white/40">
                <a href="#" class="hover:text-white transition-colors">Twitter</a>
                <a href="#" class="hover:text-white transition-colors">LinkedIn</a>
                <a href="#" class="hover:text-white transition-colors">GitHub</a>
                <a href="mailto:contact@kortek.systems" class="hover:text-white transition-colors">Email</a>
            </div>
            <div class="text-[10px] uppercase tracking-widest text-white/20">
                © <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. All rights reserved.
            </div>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
