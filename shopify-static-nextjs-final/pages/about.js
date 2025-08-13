
    import Head from 'next/head'

    export default function Page() {
      return (
        <>
          <Head><title>About</title></Head>
          <div dangerouslySetInnerHTML={ __html: `<pre>{
  "sections": {
    "image-with-text-overlay": {
      "type": "image-with-text-overlay",
      "blocks": {
        "shape-divider": {
          "type": "shape_divider",
          "settings": {
            "target_section": "below",
            "target_section_color_scheme": "scheme1",
            "style": "clouds-shape_1400x161",
            "flip_horizontal": true,
            "enable_animation": false,
            "animation_direction": ""
          }
        }
      },
      "block_order": ["shape-divider"],
      "settings": {
        "display_on_card": true,
        "display_content_below_image_on_mobile": false,
        "style": "full",
        "height": "pt-600",
        "place_content": "place-content-center-center",
        "text_align": "text-center",
        "title": "",
        "heading_size": "heading-feature",
        "richtext": "",
        "cta_url": "",
        "cta_text": "Shop Now",
        "color_scheme": "scheme1",
        "use_gradient_background": false
      }
    },
    "feature-text": {
      "type": "feature-text",
      "settings": {
        "rich_text": "Born out of a passion for pushing the boundaries of taste, Billy's Chocolate is all about bringing joy, creativity, and a bit of whimsy to your everyday indulgence. Our journey started with a simple idea: to create chocolate that’s as fun as it is delicious.",
        "mobile_text_scale": 4,
        "desktop_text_scale": 11,
        "display_on_card": false,
        "apply_effects": false,
        "content_width_desktop": "lg:w-full",
        "button_link": "",
        "button_label": "Shop Now",
        "color_scheme": "",
        "use_gradient_background": false
      }
    },
    "scrolling-text": {
      "type": "scrolling-text",
      "settings": {
        "text": "Chocolate for the best of times. Chocolate for the worst of times.",
        "repeat_text": true,
        "shape_between_text": "10_point_star",
        "animate_shape_between_text": true,
        "link": "",
        "font": "font-heading heading-secondary",
        "apply_effects": false,
        "mobile_text_scale": 2,
        "desktop_text_scale": 8,
        "speed": 120,
        "direction": "",
        "color_scheme": "scheme3",
        "use_gradient_background": false
      }
    },
    "rich-text": {
      "type": "rich-text",
      "blocks": {
        "background-pattern": {
          "type": "background_pattern",
          "settings": {
            "type": "squiggle",
            "color": "text",
            "size": 72,
            "opacity": 100,
            "enable_parallax": false,
            "parallax_speed": 3
          }
        }
      },
      "block_order": ["background-pattern"],
      "settings": {
        "title": "Our Mission",
        "heading_size": "heading-standard",
        "rich_text": "<p>We believe that chocolate should never be boring. That’s why our flavor combinations are as bold as our mission. From zesty citrus bursts to smoky chili kicks, each bar of Billy's is designed to surprise and delight your taste buds. But it’s not just about flavor; it’s about making every moment of chocolate enjoyment an adventure.</p>",
        "display_on_card": true,
        "content_width_desktop": "lg:w-2/3",
        "button_link": "",
        "button_label": "Shop Now",
        "color_scheme": "scheme4",
        "use_gradient_background": false
      }
    },
    "newsletter": {
      "type": "newsletter",
      "settings": {
        "title": "Sign up to our newsletter",
        "richtext": "<p>Receive special offers and first look at new products.</p>",
        "display_on_card": false,
        "color_scheme": "scheme2",
        "use_gradient_background": false
      }
    }
  },
  "order": [
    "image-with-text-overlay",
    "feature-text",
    "scrolling-text",
    "rich-text",
    "newsletter"
  ]
}
</pre>` } />
        </>
      )
    }
