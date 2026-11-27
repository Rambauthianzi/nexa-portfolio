export const projects = [
  {
    id: 'signal',
    name: 'Signal',
    discipline: 'Product design',
    summary: 'An analytics workspace for finding the story behind the numbers.',
    brief: 'Design a dashboard that helps a small product team see what changed since their last check-in and decide which metric to explore next.',
    approach: 'The overview pairs three baseline metrics with a weekly activity chart. A consistent card layout leaves space for comparisons and detailed views without changing how the dashboard is read.',
    deliverables: 'Dashboard, chart components, responsive layouts',
  },
  {
    id: 'forma',
    name: 'Forma',
    discipline: 'Visual systems',
    summary: 'A modular identity for an imagined festival of independent design.',
    brief: 'Give a design festival a recognizable identity that works across posters, venue signage, and small digital formats.',
    approach: 'A set of repeating circles and a condensed wordmark create a visual system that can change its composition from one application to the next.',
    deliverables: 'Art direction, identity system, poster studies',
  },
  {
    id: 'orbit',
    name: 'Orbit',
    discipline: 'Interaction & motion',
    summary: 'A music player shaped around the ritual of listening to an album.',
    brief: 'Prototype a mobile listening experience that makes album art, playback, and track navigation feel like parts of the same surface.',
    approach: 'The artwork anchors the layout. A compact playback panel keeps the time, track title, and transport controls in reach as the view changes.',
    deliverables: 'Mobile interface, playback prototype, motion studies',
  },
] as const

export type Project = (typeof projects)[number]
