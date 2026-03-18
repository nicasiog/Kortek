<?php get_header(); ?>

<!-- Hero Section -->
<section class="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-mesh">
    <div class="container mx-auto px-6 relative z-10 text-center">
        <div class="inline-block mb-4 px-4 py-1 border border-ethereal-blue/30 rounded-full bg-ethereal-blue/5 text-[10px] uppercase tracking-[0.4em] text-ethereal-blue">
            Next Gen Software Architecture
        </div>
        <h1 class="text-5xl md:text-8xl font-heading font-bold mb-8 leading-[1.1] tracking-tight">
            <?php echo get_theme_mod('hero_title', 'Engineering the Future of Intelligence'); ?>
        </h1>
        <p class="max-w-2xl mx-auto text-lg md:text-xl text-white/50 mb-12 font-light leading-relaxed">
            <?php echo get_theme_mod('hero_subtitle', 'Kortek blends elite software craftsmanship with sophisticated AI design to build the technological backbone of industry leaders.'); ?>
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#contact" class="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-ethereal-blue hover:text-white transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                Work With Us
            </a>
            <a href="#services" class="text-xs font-bold uppercase tracking-widest flex items-center group">
                View Solutions 
                <svg class="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 8l4 4m0 0l-4 4m4-4H3" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </a>
        </div>
    </div>
    <div class="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-obsidian to-transparent"></div>
</section>

<!-- Services Section -->
<section id="services" class="py-24 relative">
    <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
                <h2 class="text-xs font-bold uppercase tracking-[0.5em] text-ethereal-teal mb-4">Core Competencies</h2>
                <p class="text-3xl md:text-5xl font-heading font-medium"><?php echo get_theme_mod('services_title', 'Strategic Infrastructure.'); ?></p>
            </div>
            <p class="max-w-md text-white/40 text-sm mt-6 md:mt-0 font-light">
                We architect resilient systems that scale with your vision, integrating bleeding-edge AI to automate complexity.
            </p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Service Card 1 -->
            <div class="glass-card p-10 group hover:border-ethereal-blue/50 transition-all duration-500">
                <div class="w-12 h-12 mb-8 text-ethereal-blue opacity-80 group-hover:scale-110 transition-transform duration-500">
                    <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M4 7V4h16v3M9 20h6M12 4v16M4 11h16M4 15h16" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                </div>
                <h3 class="text-xl font-heading font-bold mb-4">Software Architecture</h3>
                <p class="text-white/50 text-sm leading-relaxed font-light">
                    Building robust, distributed systems that prioritize security, latency, and infinite scalability.
                </p>
            </div>
            <!-- Service Card 2 -->
            <div class="glass-card p-10 group hover:border-ethereal-teal/50 transition-all duration-500">
                <div class="w-12 h-12 mb-8 text-ethereal-teal opacity-80 group-hover:scale-110 transition-transform duration-500">
                    <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                </div>
                <h3 class="text-xl font-heading font-bold mb-4">AI Integration</h3>
                <p class="text-white/50 text-sm leading-relaxed font-light">
                    Deploying LLMs and custom machine learning pipelines to transform raw data into predictive power.
                </p>
            </div>
            <!-- Service Card 3 -->
            <div class="glass-card p-10 group hover:border-white/50 transition-all duration-500">
                <div class="w-12 h-12 mb-8 text-white/80 opacity-80 group-hover:scale-110 transition-transform duration-500">
                    <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                </div>
                <h3 class="text-xl font-heading font-bold mb-4">Product Strategy</h3>
                <p class="text-white/50 text-sm leading-relaxed font-light">
                    Bridging the gap between technical possibility and business value through rigorous discovery.
                </p>
            </div>
        </div>
    </div>
</section>

<!-- The Method Section -->
<section id="method" class="py-24 bg-obsidian border-y border-white/5">
    <div class="container mx-auto px-6">
        <div class="text-center mb-24">
            <h2 class="text-xs font-bold uppercase tracking-[0.5em] text-white/30 mb-4">Our Framework</h2>
            <p class="text-4xl md:text-6xl font-heading font-bold"><?php echo get_theme_mod('method_title', 'The Kortek Method'); ?></p>
        </div>
        <div class="relative">
            <div class="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative">
                <div class="flex flex-col items-center text-center">
                    <div class="w-16 h-16 rounded-full glass-card flex items-center justify-center text-xl font-heading font-bold mb-8 relative z-10">01</div>
                    <h4 class="text-xl font-bold mb-4 uppercase tracking-widest">Discovery</h4>
                    <p class="text-white/40 text-sm font-light leading-loose max-w-xs">
                        Deep-dive into existing stacks and business objectives to identify high-impact leverage points.
                    </p>
                </div>
                <div class="flex flex-col items-center text-center">
                    <div class="w-16 h-16 rounded-full glass-card flex items-center justify-center text-xl font-heading font-bold mb-8 relative z-10 border-ethereal-blue/30 shadow-[0_0_20px_rgba(0,210,255,0.1)]">02</div>
                    <h4 class="text-xl font-bold mb-4 uppercase tracking-widest">Synthesis</h4>
                    <p class="text-white/40 text-sm font-light leading-loose max-w-xs">
                        Rapid prototyping and architectural design, ensuring every line of code serves a purpose.
                    </p>
                </div>
                <div class="flex flex-col items-center text-center">
                    <div class="w-16 h-16 rounded-full glass-card flex items-center justify-center text-xl font-heading font-bold mb-8 relative z-10">03</div>
                    <h4 class="text-xl font-bold mb-4 uppercase tracking-widest">Deployment</h4>
                    <p class="text-white/40 text-sm font-light leading-loose max-w-xs">
                        Hardened, secure rollout followed by continuous optimization and AI model refinement.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Agentic Workflows Section -->
<section class="py-32 relative overflow-hidden bg-white/[0.02]">
    <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
                <h3 class="text-[10px] uppercase tracking-[0.5em] text-ethereal-blue mb-6 font-bold">
                    <?php echo get_theme_mod('agentic_subtitle', 'The next evolution of business efficiency.'); ?>
                </h3>
                <h2 class="text-4xl md:text-6xl font-heading font-bold mb-8 leading-tight">
                    <?php echo get_theme_mod('agentic_title', 'Agentic Autonomy'); ?>
                </h2>
                <div class="w-20 h-1 bg-gradient-to-r from-ethereal-blue to-ethereal-teal mb-10"></div>
                <p class="text-xl text-white/60 font-light leading-relaxed mb-12">
                    <?php echo get_theme_mod('agentic_description', 'We architect autonomous agentic workflows that reason, plan, and execute complex tasks. By integrating these systems into your business, we eliminate bottlenecks and create self-optimizing operations that scale without linear headcount growth.'); ?>
                </p>
                <div class="flex items-center gap-4 text-ethereal-teal font-bold tracking-widest text-xs uppercase group cursor-pointer">
                    <span>Explore Agentic Systems</span>
                    <div class="w-8 h-[1px] bg-ethereal-teal group-hover:w-12 transition-all duration-300"></div>
                </div>
            </div>
            <div class="relative">
                <div 
                    id="vapor-visual"
                    class="aspect-square glass-card border-white/5 relative overflow-hidden group rounded-3xl bg-[#1a0b2e] cursor-crosshair"
                >
                    <!-- Starfield -->
                    <div class="absolute inset-0">
                        <?php for($i=0; $i<60; $i++): ?>
                            <div 
                                class="star"
                                style="left: <?php echo rand(0, 100); ?>%; top: <?php echo rand(0, 100); ?>%; width: <?php echo rand(1, 3); ?>px; height: <?php echo rand(1, 3); ?>px; animation-delay: <?php echo rand(0, 50)/10; ?>s; animation-duration: <?php echo rand(20, 50)/10; ?>s;"
                            ></div>
                        <?php endfor; ?>
                    </div>

                    <!-- Vaporwave Sun -->
                    <div class="absolute top-[15%] left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gradient-to-b from-[#fff176] via-[#ffb74d] to-[#f06292] shadow-[0_0_100px_rgba(255,183,77,0.2)]">
                        <div class="absolute inset-x-0 bottom-0 h-1/2 flex flex-col justify-between py-2">
                            <?php for($i=0; $i<10; $i++): ?>
                                <div class="w-full bg-[#1a0b2e]" style="height: <?php echo 1 + $i * 1.2; ?>px; opacity: 0.8;"></div>
                            <?php endfor; ?>
                        </div>
                    </div>

                    <!-- Rugged Mountains (Wireframe) -->
                    <div class="absolute inset-0 flex items-end justify-center pb-[30%] pointer-events-none">
                        <svg class="w-full h-1/2 text-[#00d2ff] opacity-90" viewBox="0 0 1000 400" preserveAspectRatio="none">
                            <path 
                                d="M0,400 L180,120 L350,320 L500,80 L650,320 L820,120 L1000,400 Z" 
                                fill="#1a0b2e" 
                                stroke="currentColor" 
                                stroke-width="2"
                            />
                            <path d="M0,400 L180,120 M180,120 L350,320 M350,320 L500,80 M500,80 L650,320 M650,320 L820,120 M820,120 L1000,400" stroke="currentColor" stroke-width="1" opacity="0.6" />
                            <path d="M90,260 L265,220 M265,220 L425,200 M425,200 L575,200 M575,200 L735,220 M735,220 L910,260" stroke="currentColor" stroke-width="0.5" opacity="0.4" />
                        </svg>
                    </div>

                    <!-- Purple Grid Floor -->
                    <div class="absolute inset-x-0 bottom-0 h-[35%] overflow-hidden pointer-events-none">
                        <div 
                            class="w-full h-full vapor-grid-purple"
                            style="transform: perspective(150px) rotateX(65deg); transform-origin: top;"
                        ></div>
                    </div>

                    <!-- Subtle Agentic Text -->
                    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
                        <h3 class="text-5xl font-bold tracking-[0.4em] text-white/5 uppercase italic">
                            AGENTIC
                        </h3>
                    </div>

                    <!-- Scanline Effect -->
                    <div class="absolute inset-0 pointer-events-none z-40 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.05)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%]"></div>
                </div>
                <script>
                    (function() {
                        let lastStarTime = 0;
                        document.getElementById('vapor-visual').addEventListener('mousemove', function(e) {
                            const now = Date.now();
                            if (now - lastStarTime < 50) return;
                            lastStarTime = now;

                            const rect = this.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            
                            const star = document.createElement('div');
                            star.className = 'shooting-star animate-shooting-star';
                            star.style.left = x + 'px';
                            star.style.top = y + 'px';
                            this.appendChild(star);
                            setTimeout(() => star.remove(), 1000);
                        });
                    })();
                </script>
            </div>
        </div>
    </div>
</section>

<!-- Social Proof -->
<section class="py-20 overflow-hidden">
    <div class="container mx-auto px-6">
        <p class="text-center text-[10px] uppercase tracking-[0.4em] text-white/30 mb-12">Powering Next-Gen Enterprises</p>
        <div class="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <?php 
            $brands_str = get_theme_mod('social_proof_brands', 'VOLT.AI, NEURO_SYS, PRISM.CO, AETHER, QUANTUM');
            $brands = array_map('trim', explode(',', $brands_str));
            foreach ($brands as $brand) : ?>
                <span class="text-2xl font-heading font-bold tracking-tighter"><?php echo esc_html($brand); ?></span>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- CTA Section -->
<section id="contact" class="py-32 relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-ethereal-blue/5 to-transparent"></div>
    <div class="container mx-auto px-6 relative z-10 text-center">
        <div class="max-w-4xl mx-auto glass-card p-12 md:p-20 border-white/5">
            <h2 class="text-4xl md:text-6xl font-heading font-bold mb-8"><?php echo get_theme_mod('cta_title', 'Ready to Build?'); ?></h2>
            <p class="text-lg text-white/50 mb-12 font-light">
                <?php echo get_theme_mod('cta_description', "Currently accepting selective partnerships for Q3-Q4 2024. Let's discuss your technical roadmap."); ?>
            </p>
            
            <div class="mt-12 max-w-2xl mx-auto text-left">
                <?php 
                $shortcode = get_theme_mod('contact_shortcode');
                if ($shortcode) : 
                    echo do_shortcode($shortcode);
                else : ?>
                    <div class="p-8 border border-dashed border-white/10 rounded-xl text-center">
                        <p class="text-white/30 text-sm italic mb-6">Contact Form Placeholder: Install a plugin like Contact Form 7 and paste the shortcode in the Customizer.</p>
                        <button class="group relative px-12 py-6 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs overflow-hidden transition-all duration-300">
                            <span class="relative z-10">Initiate Brief</span>
                            <div class="absolute inset-0 bg-ethereal-teal translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
