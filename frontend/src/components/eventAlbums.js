import episodeThree from '../assets/optimized/hackverse-3.webp';

// Photo numbers correspond to the original event folders. Reserve their aspect
// ratios before decoding so later rows stay put as the visitor scrolls.
function album(prefix, groups, ratios) {
  return ratios.map((ratio, i) => {
    const number = i + 1;
    const sideways = prefix === 'h1' && number === 16;
    const base = '/gallery/' + prefix + '-' + number;
    const category = Object.keys(groups).find(name => groups[name].includes(number));
    return { src: base + '.webp', thumb: base + '-sm.webp', ratio: sideways ? 1 / ratio : ratio, sideways, category, number };
  });
}

export const pastEvents = [
  {
    id: 'hackverse-3', name: 'Hackverse 3', title: 'Hackverse Episode 3',
    subtitle: 'The Next Frontier', image: episodeThree,
    category: 'Flagship summit & CTF', participants: '420+ participants',
    description: 'The annual club summit featured malware analysis, hardware security demos, and a CTF competition.',
    photos: [{ src: episodeThree, thumb: episodeThree, ratio: 1.5, category: 'Event cover', number: 1 }]
  },
  {
    id: 'hackverse-2', name: 'Hackverse 2', title: 'Hackverse Episode 2',
    subtitle: 'Access Granted', image: '/gallery/h2-7-sm.webp',
    category: 'Flagship workshop', participants: '200+ participants',
    description: 'A live demonstration on Windows malware, Android spyware, and digital espionage.',
    photos: album('h2', {
      Audience: [1, 2, 3, 5], 'On stage': [4, 6, 7, 8, 9]
    }, [.563, 1.775, 1.775, 1.775, 1.775, 1.775, 1.775, .563, .563])
  },
  {
    id: 'hackverse-1', name: 'Hackverse 1', title: 'Hackverse Episode 1',
    subtitle: 'The Journey Begins', image: '/gallery/h1-12-sm.webp',
    category: 'Inaugural event', participants: '300+ participants',
    description: 'An introduction to software vulnerabilities, data breaches, and the dark web.',
    photos: album('h1', {
      Audience: [3, 4, 5, 6, 7, 8, 10, 11, 15, 16], 'On stage': [1, 2, 9, 14], Team: [12, 13]
    }, [.563, 1.775, 1.333, 1.775, .563, 1.775, 1.775, .563, .563, 1.333, 1.333, 1.333, 1.333, .75, 1.775, 1.775])
  },
  {
    id: 'devsecops', name: 'DevSecOps', title: 'DevSecOps & Cloud Security',
    subtitle: 'Hands-on workshop', image: '/gallery/dev-6-sm.webp',
    category: 'Technical workshop', participants: '110+ participants',
    description: 'A hands-on workshop on CI/CD security, secrets management, and cloud hardening.',
    photos: album('dev', {
      Workshop: [1, 7, 8], Team: [2, 3, 4, 5, 6]
    }, [1.775, 1.775, 1.775, 1.333, 1.333, 1.333, 1.333, 1.333])
  }
];
