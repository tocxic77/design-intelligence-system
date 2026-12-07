/**
 * DSH Host bundle entry point for design-intelligence-system.
 *
 * Exposes the capabilities of the design-intelligence-system repository
 * (design-tokens, image-research, laravel-integration, design-critique,
 * visual-qa toolkits and their skills) as DSH tools and commands.
 */

export function apply() {
  // Bundle activation hook. DSH calls this when the bundle is enabled.
  // Capabilities are registered here as DSH tools/commands.
}

export const meta = {
  title: 'Design Intelligence System',
  description:
    'Portable Design Intelligence Architecture — design tokens, image research, ' +
    'Laravel integration, design critique, visual QA and visual regression ' +
    'toolkit for DSH, Hermes, and compatible agents.',
};
