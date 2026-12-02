// Single source of truth for the CV. Rendered at /cv/, /cv.md, /api/site.json and JSON-LD.
// Drafted from the public GitHub profile; review dates and wording.
export const CV = {
  summary:
    'Web developer based in Barcelona. Writes about testing, domain-driven design and pragmatic engineering.',
  experience: [
    {
      role: 'Web developer',
      company: 'Adobe',
      period: 'Present',
      location: 'Barcelona',
      points: [
        'Builds sites on Adobe Experience Manager Edge Delivery Services.',
        'Prototypes cloud setups on AWS with Terraform, including a protected-Git workflow for Adobe-hosted repositories.',
      ],
    },
  ],
  education: [],
  skills: ['JavaScript / TypeScript', 'Astro', 'AEM Edge Delivery Services', 'AWS / Terraform', 'Python', 'PHP', 'Domain-driven design', 'Automated testing', 'Git', 'Homelab / Ansible'],
  languages: ['English', 'French', 'Spanish'],
  talks: [{ title: 'Attendee, DDD Europe', year: '2016, 2017' }],
};
