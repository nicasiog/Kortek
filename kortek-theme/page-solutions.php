<?php
/**
 * Template Name: Solutions Page
 */
get_header(); ?>

<main class="pt-32 pb-24 min-h-screen">
    <div id="solutions-list" class="container mx-auto px-6">
        <!-- Hero Section -->
        <div class="mb-24">
            <h1 class="text-5xl md:text-7xl font-heading font-bold mb-8 leading-tight tracking-tight">
                Architecting <br/>
                <span class="bg-clip-text text-transparent bg-gradient-to-r from-ethereal-blue to-ethereal-teal">Industry Solutions</span>
            </h1>
            <p class="max-w-2xl text-xl text-white/50 font-light leading-relaxed">
                We don't just build software; we engineer competitive advantages. Explore our specialized frameworks for autonomous operations and intelligent infrastructure.
            </p>
        </div>

        <!-- Solutions Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <?php
            $args = array(
                'post_type' => 'solution',
                'posts_per_page' => -1,
                'orderby' => 'menu_order',
                'order' => 'ASC'
            );
            $solutions_query = new WP_Query($args);
            $portfolio_js_data = array();

            if ($solutions_query->have_posts()) :
                while ($solutions_query->have_posts()) : $solutions_query->the_post();
                    $id = get_the_ID();
                    $type = get_post_meta($id, 'solution_type', true) ?: 'Case Study';
                    $features = get_post_meta($id, 'solution_features', true);
                    $features_array = $features ? explode(',', $features) : array();
                    $architecture = get_post_meta($id, 'solution_architecture', true);
                    $ai_engine = get_post_meta($id, 'solution_ai_engine', true);
                    $metrics = get_post_meta($id, 'solution_metrics', true); // Expected format: Label:Value|Label:Value
                    
                    $metrics_array = array();
                    if ($metrics) {
                        $m_parts = explode('|', $metrics);
                        foreach ($m_parts as $part) {
                            $kv = explode(':', $part);
                            if (count($kv) == 2) {
                                $metrics_array[] = array('label' => trim($kv[0]), 'value' => trim($kv[1]));
                            }
                        }
                    }

                    $portfolio_js_data[$id] = array(
                        'title' => get_the_title(),
                        'type' => $type,
                        'content' => get_the_content(),
                        'image' => get_the_post_thumbnail_url($id, 'full'),
                        'architecture' => $architecture,
                        'ai_engine' => $ai_engine,
                        'metrics' => $metrics_array
                    );
            ?>
                <div class="glass-card p-12 border-white/5 group hover:border-ethereal-blue/30 transition-all duration-500">
                    <div class="w-16 h-16 bg-ethereal-blue/10 rounded-2xl flex items-center justify-center text-ethereal-blue mb-8 group-hover:scale-110 transition-transform">
                        <?php 
                        $icon = get_post_meta($id, 'solution_icon', true) ?: 'lightbulb';
                        // Simple icon mapping or use an icon library
                        ?>
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"></path></svg>
                    </div>
                    <h3 class="text-2xl font-heading font-bold mb-4"><?php the_title(); ?></h3>
                    <p class="text-white/40 mb-8 font-light leading-relaxed">
                        <?php echo get_the_excerpt(); ?>
                    </p>
                    <?php if (!empty($features_array)) : ?>
                        <ul class="space-y-3 mb-10">
                            <?php foreach ($features_array as $feature) : ?>
                                <li class="flex items-center text-sm text-white/60"><span class="w-1.5 h-1.5 bg-ethereal-blue rounded-full mr-3"></span> <?php echo esc_html(trim($feature)); ?></li>
                            <?php endforeach; ?>
                        </ul>
                    <?php endif; ?>
                    <button onclick="showPortfolio(<?php echo $id; ?>)" class="text-xs font-bold uppercase tracking-widest text-ethereal-blue hover:text-white transition-colors">Case Study &rarr;</button>
                </div>
            <?php
                endwhile;
                wp_reset_postdata();
            else :
            ?>
                <div class="col-span-2 p-20 glass-card border-dashed border-white/10 text-center">
                    <p class="text-white/30 italic">No solutions found. Add some in the WordPress admin under "Solutions".</p>
                </div>
            <?php endif; ?>
        </div>

        <!-- Contact Bridge -->
        <div class="mt-32 p-12 glass-card border-ethereal-blue/20 text-center">
            <h2 class="text-3xl font-heading font-bold mb-6">Need a Custom Framework?</h2>
            <p class="text-white/50 mb-10 max-w-xl mx-auto font-light">
                Our engineering team specializes in building bespoke solutions for complex technical challenges.
            </p>
            <a href="<?php echo home_url('/#contact'); ?>" class="inline-block px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-ethereal-blue hover:text-white transition-all duration-500">
                Consult With Our Architects
            </a>
        </div>
    </div>

    <!-- Portfolio Detail View (Hidden by default) -->
    <div id="portfolio-detail" class="container mx-auto px-6 hidden">
        <button 
            onclick="hidePortfolio()"
            class="flex items-center text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white mb-12 transition-colors"
        >
            &larr; Back to Solutions
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div class="lg:col-span-2">
                <div id="portfolio-type" class="inline-block mb-6 px-4 py-1 border border-ethereal-blue/30 rounded-full bg-ethereal-blue/5 text-[10px] uppercase tracking-[0.4em] text-ethereal-blue">
                    Case Study
                </div>
                <h1 id="portfolio-title" class="text-4xl md:text-6xl font-heading font-bold mb-10 leading-tight">
                    Portfolio Title
                </h1>

                <!-- Media Container -->
                <div id="portfolio-media" class="mb-12 rounded-2xl overflow-hidden border border-white/5 bg-white/5 aspect-video flex items-center justify-center">
                    <!-- Dynamic content will be injected here -->
                </div>

                <div class="prose prose-invert max-w-none">
                    <p id="portfolio-content" class="text-xl text-white/60 font-light leading-relaxed mb-8">
                        Content goes here...
                    </p>
                    <div class="h-px w-full bg-white/10 my-12"></div>
                    <h3 class="text-2xl font-heading font-bold mb-6">Technical Implementation</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        <div class="p-8 glass-card border-white/5">
                            <h4 class="text-sm font-bold uppercase tracking-widest mb-4 text-ethereal-blue">Architecture</h4>
                            <p class="text-sm text-white/40 font-light leading-relaxed">
                                Distributed microservices architecture utilizing event-driven synchronization for sub-millisecond latency.
                            </p>
                        </div>
                        <div class="p-8 glass-card border-white/5">
                            <h4 class="text-sm font-bold uppercase tracking-widest mb-4 text-ethereal-teal">AI Engine</h4>
                            <p class="text-sm text-white/40 font-light leading-relaxed">
                                Custom-tuned transformer models optimized for domain-specific reasoning and autonomous decision making.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="space-y-8">
                <div class="glass-card p-8 border-white/5">
                    <h3 class="text-lg font-heading font-bold mb-6">Key Metrics</h3>
                    <div class="space-y-6">
                        <div>
                            <div class="text-3xl font-bold text-ethereal-blue">42%</div>
                            <div class="text-[10px] uppercase tracking-widest text-white/30 mt-1">Efficiency Gain</div>
                        </div>
                        <div>
                            <div class="text-3xl font-bold text-ethereal-teal">1.2s</div>
                            <div class="text-[10px] uppercase tracking-widest text-white/30 mt-1">Avg. Response Time</div>
                        </div>
                        <div>
                            <div class="text-3xl font-bold text-white">99.99%</div>
                            <div class="text-[10px] uppercase tracking-widest text-white/30 mt-1">System Uptime</div>
                        </div>
                    </div>
                </div>
                
                <div class="glass-card p-8 border-ethereal-blue/20 bg-ethereal-blue/5">
                    <h3 class="text-lg font-heading font-bold mb-4">Request Access</h3>
                    <p class="text-sm text-white/50 mb-6 font-light">
                        Interested in deploying this framework? Schedule a technical deep-dive with our architects.
                    </p>
                    <button class="w-full py-4 bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:bg-ethereal-blue hover:text-white transition-all duration-300">
                        Book Briefing
                    </button>
                </div>
            </div>
        </div>
    </div>
</main>

<script>
    const portfolioData = <?php echo json_encode($portfolio_js_data); ?>;

    function showPortfolio(id) {
        const data = portfolioData[id];
        if (!data) return;

        document.getElementById('portfolio-title').innerText = data.title;
        document.getElementById('portfolio-type').innerText = data.type;
        document.getElementById('portfolio-content').innerHTML = data.content;
        
        const mediaContainer = document.getElementById('portfolio-media');
        mediaContainer.innerHTML = '';
        
        if (data.image) {
            mediaContainer.innerHTML = `<img src="${data.image}" class="w-full h-full object-cover" alt="${data.title}" referrerPolicy="no-referrer">`;
        } else {
            mediaContainer.innerHTML = `<div class="text-white/20 text-xs uppercase tracking-widest">No Media Provided</div>`;
        }

        // Update architecture and AI engine
        const techContainer = document.querySelector('.prose .grid');
        if (techContainer) {
            const archP = techContainer.querySelector('div:first-child p');
            const aiP = techContainer.querySelector('div:last-child p');
            if (archP) archP.innerText = data.architecture || "Distributed microservices architecture utilizing event-driven synchronization for sub-millisecond latency.";
            if (aiP) aiP.innerText = data.ai_engine || "Custom-tuned transformer models optimized for domain-specific reasoning and autonomous decision making.";
        }

        // Update metrics
        const metricsContainer = document.querySelector('#portfolio-detail .space-y-6');
        if (metricsContainer && data.metrics && data.metrics.length > 0) {
            metricsContainer.innerHTML = data.metrics.map((m, i) => `
                <div>
                    <div class="text-3xl font-bold ${i === 0 ? 'text-ethereal-blue' : i === 1 ? 'text-ethereal-teal' : 'text-white'}">${m.value}</div>
                    <div class="text-[10px] uppercase tracking-widest text-white/30 mt-1">${m.label}</div>
                </div>
            `).join('');
        } else if (metricsContainer) {
            // Default metrics if none provided
            metricsContainer.innerHTML = `
                <div>
                    <div class="text-3xl font-bold text-ethereal-blue">42%</div>
                    <div class="text-[10px] uppercase tracking-widest text-white/30 mt-1">Efficiency Gain</div>
                </div>
                <div>
                    <div class="text-3xl font-bold text-ethereal-teal">1.2s</div>
                    <div class="text-[10px] uppercase tracking-widest text-white/30 mt-1">Avg. Response Time</div>
                </div>
                <div>
                    <div class="text-3xl font-bold text-white">99.99%</div>
                    <div class="text-[10px] uppercase tracking-widest text-white/30 mt-1">System Uptime</div>
                </div>
            `;
        }
        
        document.getElementById('solutions-list').classList.add('hidden');
        document.getElementById('portfolio-detail').classList.remove('hidden');
        window.scrollTo(0, 0);
    }

    function hidePortfolio() {
        document.getElementById('solutions-list').classList.remove('hidden');
        document.getElementById('portfolio-detail').classList.add('hidden');
        window.scrollTo(0, 0);
    }
</script>

<?php get_footer(); ?>
