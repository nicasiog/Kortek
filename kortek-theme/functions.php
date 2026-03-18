<?php
/**
 * Kortek Systems functions and definitions
 */

function kortek_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'kortek'),
    ));
}
add_action('after_setup_theme', 'kortek_setup');

function kortek_scripts() {
    // Tailwind CDN for demo purposes
    wp_enqueue_script('tailwind-cdn', 'https://cdn.tailwindcss.com?plugins=forms,container-queries', array(), null, false);
    
    // Google Fonts
    wp_enqueue_style('kortek-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@300;500;700&display=swap', array(), null);
    
    // Main Stylesheet
    wp_enqueue_style('kortek-style', get_stylesheet_uri());
}
add_action('wp_enqueue_scripts', 'kortek_scripts');

/**
 * Customizer Settings for Editable Content
 */
function kortek_customize_register($wp_customize) {
    // Hero Section
    $wp_customize->add_section('kortek_hero', array(
        'title' => __('Hero Section', 'kortek'),
        'priority' => 30,
    ));

    $wp_customize->add_setting('hero_title', array('default' => 'Engineering the Future of Intelligence'));
    $wp_customize->add_control('hero_title', array('label' => 'Hero Title', 'section' => 'kortek_hero', 'type' => 'text'));

    $wp_customize->add_setting('hero_subtitle', array('default' => 'Kortek blends elite software craftsmanship with sophisticated AI design to build the technological backbone of industry leaders.'));
    $wp_customize->add_control('hero_subtitle', array('label' => 'Hero Subtitle', 'section' => 'kortek_hero', 'type' => 'textarea'));

    // Services Section
    $wp_customize->add_section('kortek_services', array(
        'title' => __('Services Section', 'kortek'),
        'priority' => 40,
    ));

    $wp_customize->add_setting('services_title', array('default' => 'Strategic Infrastructure.'));
    $wp_customize->add_control('services_title', array('label' => 'Services Title', 'section' => 'kortek_services', 'type' => 'text'));

    $wp_customize->add_setting('services_subtitle', array('default' => 'We architect resilient systems that scale with your vision, integrating bleeding-edge AI to automate complexity.'));
    $wp_customize->add_control('services_subtitle', array('label' => 'Services Subtitle', 'section' => 'kortek_services', 'type' => 'textarea'));

    // Method Section
    $wp_customize->add_section('kortek_method', array(
        'title' => __('Method Section', 'kortek'),
        'priority' => 50,
    ));

    $wp_customize->add_setting('method_title', array('default' => 'The Kortek Method'));
    $wp_customize->add_control('method_title', array('label' => 'Method Title', 'section' => 'kortek_method', 'type' => 'text'));

    // CTA Section
    $wp_customize->add_section('kortek_cta', array(
        'title' => __('CTA Section', 'kortek'),
        'priority' => 60,
    ));

    $wp_customize->add_setting('cta_title', array('default' => 'Ready to Build?'));
    $wp_customize->add_control('cta_title', array('label' => 'CTA Title', 'section' => 'kortek_cta', 'type' => 'text'));

    $wp_customize->add_setting('cta_description', array('default' => "Currently accepting selective partnerships for Q3-Q4 2024. Let's discuss your technical roadmap."));
    $wp_customize->add_control('cta_description', array('label' => 'CTA Description', 'section' => 'kortek_cta', 'type' => 'textarea'));

    // Contact Form Setting
    $wp_customize->add_setting('contact_shortcode', array('default' => ''));
    $wp_customize->add_control('contact_shortcode', array(
        'label' => 'Contact Form Shortcode',
        'description' => 'Paste your Contact Form 7 or WPForms shortcode here.',
        'section' => 'kortek_cta',
        'type' => 'text'
    ));

    // Social Proof Brands
    $wp_customize->add_section('kortek_social', array('title' => 'Social Proof', 'priority' => 35));
    $wp_customize->add_setting('social_proof_brands', array('default' => 'VOLT.AI, NEURO_SYS, PRISM.CO, AETHER, QUANTUM'));
    $wp_customize->add_control('social_proof_brands', array(
        'label' => 'Brand Names',
        'description' => 'Comma-separated list of brand names to display in the social proof section.',
        'section' => 'kortek_social',
        'type' => 'text'
    ));

    // Agentic Workflows Section
    $wp_customize->add_section('kortek_agentic', array('title' => 'Agentic Workflows', 'priority' => 32));
    
    $wp_customize->add_setting('agentic_title', array('default' => 'Agentic Autonomy'));
    $wp_customize->add_control('agentic_title', array('label' => 'Section Title', 'section' => 'kortek_agentic', 'type' => 'text'));
    
    $wp_customize->add_setting('agentic_subtitle', array('default' => 'The next evolution of business efficiency.'));
    $wp_customize->add_control('agentic_subtitle', array('label' => 'Section Subtitle', 'section' => 'kortek_agentic', 'type' => 'text'));
    
    $wp_customize->add_setting('agentic_description', array('default' => 'We architect autonomous agentic workflows that reason, plan, and execute complex tasks. By integrating these systems into your business, we eliminate bottlenecks and create self-optimizing operations that scale without linear headcount growth.'));
    $wp_customize->add_control('agentic_description', array('label' => 'Section Description', 'section' => 'kortek_agentic', 'type' => 'textarea'));
}
add_action('customize_register', 'kortek_customize_register');

/**
 * Register Solutions Custom Post Type
 */
function kortek_register_solutions() {
    $labels = array(
        'name'                  => _x('Solutions', 'Post Type General Name', 'kortek'),
        'singular_name'         => _x('Solution', 'Post Type Singular Name', 'kortek'),
        'menu_name'             => __('Solutions', 'kortek'),
        'name_admin_bar'        => __('Solution', 'kortek'),
        'archives'              => __('Solution Archives', 'kortek'),
        'attributes'            => __('Solution Attributes', 'kortek'),
        'parent_item_colon'     => __('Parent Solution:', 'kortek'),
        'all_items'             => __('All Solutions', 'kortek'),
        'add_new_item'          => __('Add New Solution', 'kortek'),
        'add_new'               => __('Add New', 'kortek'),
        'new_item'              => __('New Solution', 'kortek'),
        'edit_item'             => __('Edit Solution', 'kortek'),
        'update_item'           => __('Update Solution', 'kortek'),
        'view_item'             => __('View Solution', 'kortek'),
        'view_items'            => __('View Solutions', 'kortek'),
        'search_items'          => __('Search Solution', 'kortek'),
        'not_found'             => __('Not found', 'kortek'),
        'not_found_in_trash'    => __('Not found in Trash', 'kortek'),
        'featured_image'        => __('Featured Image', 'kortek'),
        'set_featured_image'    => __('Set featured image', 'kortek'),
        'remove_featured_image' => __('Remove featured image', 'kortek'),
        'use_featured_image'    => __('Use as featured image', 'kortek'),
        'insert_into_item'      => __('Insert into solution', 'kortek'),
        'uploaded_to_this_item' => __('Uploaded to this solution', 'kortek'),
        'items_list'            => __('Solutions list', 'kortek'),
        'items_list_navigation' => __('Solutions list navigation', 'kortek'),
        'filter_items_list'     => __('Filter solutions list', 'kortek'),
    );
    $args = array(
        'label'                 => __('Solution', 'kortek'),
        'description'           => __('Case studies and technical frameworks', 'kortek'),
        'labels'                => $labels,
        'supports'              => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'hierarchical'          => false,
        'public'                => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_position'         => 5,
        'menu_icon'             => 'dashicons-lightbulb',
        'show_in_admin_bar'     => true,
        'show_in_nav_menus'     => true,
        'can_export'            => true,
        'has_archive'           => true,
        'exclude_from_search'   => false,
        'publicly_queryable'    => true,
        'capability_type'       => 'page',
        'show_in_rest'          => true,
    );
    register_post_type('solution', $args);
}
add_action('init', 'kortek_register_solutions', 0);
