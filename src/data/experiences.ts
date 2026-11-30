export type ExperienceId = 'surf' | 'yoga';

export const EXPERIENCES = [
  {
    id: 'surf',
    title: 'Surf by the Atlantic',
    summary: 'Time in the ocean, with a coach, equipment and transport to local surf spots.',
    description: 'Add a surf experience to your stay in Imi Ouaddar. Tell us your level and preferred dates so the lodge can confirm a suitable session with you.',
    image: '/media/seed/surf/coversurf.jpg',
    imageAlt: 'Surfers in the Atlantic near the beach',
    detailImage: '/media/seed/surf/beginner-surf-lesson-1024x680.webp',
    detailImageAlt: 'Surf coaching at the beach',
    detailsTitle: 'What is included',
    details: ['Surfboard', 'Wetsuit', 'Surf coach', 'Transport to local surf spots'],
    planning: 'Duration, number of sessions and surf conditions will be confirmed by the lodge. Accommodation and meals are priced separately.',
    extraId: 'surf-pack',
    requestLabel: 'Add surf to my stay',
    learnLabel: 'Learn more about surf',
  },
  {
    id: 'yoga',
    title: 'Yoga at your own pace',
    summary: 'A slower moment by the coast. Ask about a yoga session during your stay.',
    description: 'Make space to pause during your stay at Blue Wave Lodge. Send us your preferences for yoga and the lodge will confirm the session format, timing and availability with you.',
    image: '/media/seed/rooftop-restau/49465fe7-5a5d-44d2-b65f-d325b33833d1.jpeg',
    imageAlt: 'The lodge terrace overlooking the Atlantic',
    detailImage: '/media/seed/rooftop-restau/6ce0ce79-9543-44a4-abbc-7f3706c85b03.jpeg',
    detailImageAlt: 'A quiet corner of the lodge terrace',
    detailsTitle: 'Plan your session',
    details: ['Your preferred day and time', 'Your experience level', 'The number of participants', 'Any preferences for your session'],
    planning: 'Session length, instructor, equipment and availability will be confirmed by the lodge. Accommodation and meals are priced separately.',
    extraId: 'yoga',
    requestLabel: 'Add yoga to my stay',
    learnLabel: 'Learn more about yoga',
  },
] as const;

export const getExperience = (id: string) => EXPERIENCES.find(experience => experience.id === id);
