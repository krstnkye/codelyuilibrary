/* Professional Creative Workflow Packs
   Pre-built creative starter kits that users can browse and import into the vault.
   Each pack includes gradient, background, motion and design-token configs. */
(function (root) {
  'use strict';

  root.CODELY_WORKFLOW_PACKS = [
    {
      id: 'saas-dark',
      name: 'SaaS Dark Pro',
      desc: 'Premium dark SaaS landing page kit: deep blues with violet accents, glass surfaces, smooth entrance animations.',
      category: 'SaaS',
      tokens: {
        primary: '#3B82F6', secondary: '#A78BFA', accent: '#22D3EE',
        background: '#0B1220', surface: '#131C2E', text: '#F4F1EA', muted: '#9AA4B2',
        fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 12, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 135,
        stops: [{ color: '#0B1220', pos: 0 }, { color: '#1E293B', pos: 50 }, { color: '#0F172A', pos: 100 }]
      },
      motionProfile: 'Balanced',
      tags: ['saas', 'dark', 'premium', 'glass', 'blue', 'violet']
    },
    {
      id: 'creative-agency',
      name: 'Creative Agency',
      desc: 'Bold agency portfolio kit: lime and charcoal, editorial typography, expressive motion with parallax.',
      category: 'Portfolio',
      tokens: {
        primary: '#B9F36B', secondary: '#A78BFA', accent: '#F59E0B',
        background: '#151719', surface: '#22272B', text: '#F5F5F0', muted: '#9AA4B2',
        fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 8, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 160,
        stops: [{ color: '#151719', pos: 0 }, { color: '#1A1F23', pos: 60 }, { color: '#22272B', pos: 100 }]
      },
      motionProfile: 'Expressive',
      tags: ['agency', 'portfolio', 'bold', 'lime', 'editorial']
    },
    {
      id: 'ecommerce-warm',
      name: 'E-Commerce Warm',
      desc: 'Warm, inviting e-commerce kit: amber and cream tones, rounded corners, friendly bounce animations.',
      category: 'E-Commerce',
      tokens: {
        primary: '#F59E0B', secondary: '#EC4899', accent: '#10B981',
        background: '#FFFBF0', surface: '#FFF7E6', text: '#1C1917', muted: '#78716C',
        fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 16, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 180,
        stops: [{ color: '#FFFBF0', pos: 0 }, { color: '#FFF7E6', pos: 50 }, { color: '#FEF3C7', pos: 100 }]
      },
      motionProfile: 'Subtle',
      tags: ['ecommerce', 'warm', 'amber', 'cream', 'friendly', 'light']
    },
    {
      id: 'fintech-minimal',
      name: 'Fintech Minimal',
      desc: 'Clean fintech dashboard kit: deep navy with emerald accents, precise animations, data-focused typography.',
      category: 'Dashboard',
      tokens: {
        primary: '#10B981', secondary: '#3B82F6', accent: '#F59E0B',
        background: '#0A0F1A', surface: '#111827', text: '#E5E7EB', muted: '#6B7280',
        fontHeading: 'Inter', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 8, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 180,
        stops: [{ color: '#0A0F1A', pos: 0 }, { color: '#111827', pos: 100 }]
      },
      motionProfile: 'Minimal',
      tags: ['fintech', 'dashboard', 'minimal', 'emerald', 'navy', 'data']
    },
    {
      id: 'editorial-magazine',
      name: 'Editorial Magazine',
      desc: 'Elegant editorial kit: serif headings, generous whitespace, cinematic scroll reveals, monochrome with a red accent.',
      category: 'Editorial',
      tokens: {
        primary: '#DC2626', secondary: '#1F2937', accent: '#DC2626',
        background: '#FAFAFA', surface: '#FFFFFF', text: '#111827', muted: '#6B7280',
        fontHeading: 'Georgia', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 4, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 180,
        stops: [{ color: '#FAFAFA', pos: 0 }, { color: '#F3F4F6', pos: 100 }]
      },
      motionProfile: 'Cinematic',
      tags: ['editorial', 'magazine', 'serif', 'elegant', 'light', 'red']
    },
    {
      id: 'gaming-neon',
      name: 'Gaming Neon',
      desc: 'High-energy gaming kit: neon pink and cyan on black, glitch effects, dynamic motion with particle backgrounds.',
      category: 'Gaming',
      tokens: {
        primary: '#EC4899', secondary: '#06B6D4', accent: '#B9F36B',
        background: '#0A0A0A', surface: '#1A1A2E', text: '#F0F0F0', muted: '#8888AA',
        fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 6, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 135,
        stops: [{ color: '#0A0A0A', pos: 0 }, { color: '#1A1A2E', pos: 50 }, { color: '#16213E', pos: 100 }]
      },
      motionProfile: 'Dynamic',
      tags: ['gaming', 'neon', 'cyberpunk', 'pink', 'cyan', 'dark']
    },
    {
      id: 'wellness-calm',
      name: 'Wellness Calm',
      desc: 'Soothing wellness kit: sage green and warm neutrals, organic shapes, gentle fade animations, reduced-motion first.',
      category: 'Wellness',
      tokens: {
        primary: '#6B8F71', secondary: '#D4A373', accent: '#E9C46A',
        background: '#FEFDF8', surface: '#F5F0E8', text: '#2D3A2E', muted: '#7A8B7C',
        fontHeading: 'Georgia', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 20, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 180,
        stops: [{ color: '#FEFDF8', pos: 0 }, { color: '#F5F0E8', pos: 100 }]
      },
      motionProfile: 'Subtle',
      tags: ['wellness', 'calm', 'organic', 'sage', 'light', 'gentle']
    },
    {
      id: 'startup-vibrant',
      name: 'Startup Vibrant',
      desc: 'Energetic startup kit: vivid gradient transitions, purple to orange spectrum, bold typography, bouncy animations.',
      category: 'Startup',
      tokens: {
        primary: '#7C3AED', secondary: '#F97316', accent: '#EC4899',
        background: '#0F0A1A', surface: '#1A1333', text: '#F5F3FF', muted: '#A78BFA',
        fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono',
        radius: 12, spacingUnit: 4
      },
      gradient: {
        type: 'linear', angle: 135,
        stops: [{ color: '#7C3AED', pos: 0 }, { color: '#EC4899', pos: 50 }, { color: '#F97316', pos: 100 }]
      },
      motionProfile: 'Expressive',
      tags: ['startup', 'vibrant', 'purple', 'orange', 'gradient', 'bold']
    }
  ];
})(typeof window !== 'undefined' ? window : this);
