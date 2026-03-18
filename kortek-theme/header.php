<!DOCTYPE html>
<html <?php language_attributes(); ?> class="scroll-smooth">
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        obsidian: '#050505',
                        'ethereal-blue': '#00d2ff',
                        'ethereal-teal': '#3aedc4',
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        heading: ['Space Grotesk', 'sans-serif'],
                    }
                }
            }
        }
    </script>
    <style>
        body { background-color: #050505; color: #ffffff; }
        .glass-card {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .glow-text { text-shadow: 0 0 20px rgba(0, 210, 255, 0.5); }
        .bg-gradient-mesh {
            background-image: 
                radial-gradient(at 0% 0%, hsla(191,100%,50%,0.1) 0, transparent 50%), 
                radial-gradient(at 100% 100%, hsla(166,82%,54%,0.1) 0, transparent 50%);
        }
    </style>
</head>
<body <?php body_class('font-sans antialiased bg-obsidian text-white'); ?>>

<nav class="fixed top-0 w-full z-50 px-6 py-6 bg-black/80 backdrop-blur-md border-b border-white/10">
    <div class="max-w-7xl mx-auto flex justify-between items-center">
        <div class="flex items-center font-heading font-bold tracking-tighter text-xl">
            <?php bloginfo('name'); ?><span class="text-ethereal-blue">.</span>
        </div>
        
        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8 text-sm font-medium tracking-widest uppercase opacity-70">
            <?php
            wp_nav_menu(array(
                'theme_location' => 'primary',
                'container' => false,
                'menu_class' => 'flex space-x-8',
                'fallback_cb' => false,
            ));
            ?>
        </div>

        <div class="flex items-center space-x-4">
            <a href="#contact" class="hidden sm:block px-6 py-2 border border-white/20 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300">
                Work With Us
            </a>

            <!-- Mobile Menu Toggle -->
            <button id="mobile-menu-toggle" class="md:hidden flex flex-col space-y-1.5 p-2 focus:outline-none">
                <span class="w-6 h-0.5 bg-white transition-all duration-300 origin-center"></span>
                <span class="w-6 h-0.5 bg-white transition-all duration-300"></span>
                <span class="w-6 h-0.5 bg-white transition-all duration-300 origin-center"></span>
            </button>
        </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div id="mobile-menu" class="hidden md:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center">
        <div class="flex flex-col space-y-8 text-center text-2xl font-heading font-bold tracking-widest uppercase">
            <?php
            wp_nav_menu(array(
                'theme_location' => 'primary',
                'container' => false,
                'menu_class' => 'flex flex-col space-y-8',
                'fallback_cb' => false,
            ));
            ?>
            <a href="#contact" class="mobile-link inline-block px-10 py-5 border border-white/20 text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300">
                Work With Us
            </a>
        </div>
    </div>
</nav>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const toggle = document.getElementById('mobile-menu-toggle');
        const menu = document.getElementById('mobile-menu');
        const spans = toggle.querySelectorAll('span');
        const links = menu.querySelectorAll('a');

        toggle.addEventListener('click', function() {
            const isHidden = menu.classList.contains('hidden');
            
            if (!isHidden) {
                menu.classList.add('hidden');
                document.body.style.overflow = '';
                spans[0].classList.remove('rotate-45', 'translate-y-2.5');
                spans[1].classList.remove('opacity-0');
                spans[2].classList.remove('-rotate-45', '-translate-y-2.5');
            } else {
                menu.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
                spans[0].classList.add('rotate-45', 'translate-y-2.5');
                spans[1].classList.add('opacity-0');
                spans[2].classList.add('-rotate-45', '-translate-y-2.5');
            }
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
                document.body.style.overflow = '';
                spans[0].classList.remove('rotate-45', 'translate-y-2.5');
                spans[1].classList.remove('opacity-0');
                spans[2].classList.remove('-rotate-45', '-translate-y-2.5');
            });
        });
    });
</script>
