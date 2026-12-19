export type EraId = 'purple' | 'pink' | 'red' | 'green' | 'blue';

export interface Era {
  id: EraId;
  name: string;
  years: string;
  character: string;
  color: string;
  question: string;
  description: string;
  image: string;
}

export const ERAS: Era[] = [
  {
    id: 'purple',
    name: 'Purple',
    years: '2016–2022',
    character: 'Playful, funny',
    color: '#8B35FF',
    question: 'Do I Make You Smile?',
    description: 'The beginning of a playful journey filled with comedy, memes, friendship and laughter.',
    image: 'images/eras/purple-era.png',
  },
  {
    id: 'pink',
    name: 'Pink',
    years: '2022–2027',
    character: 'Romantic, emotional',
    color: '#FF2D96',
    question: 'Do You Love Me?',
    description: 'A romantic chapter filled with love, emotions and unforgettable memories with Roohani Noorani.',
    image: 'images/eras/pink-era.png',
  },
  {
    id: 'red',
    name: 'Red',
    years: '2027–2030',
    character: 'Cold, dominant',
    color: '#FF2638',
    question: 'Do You Respect Me?',
    description: 'After Roohani leaves in 2028, X LOVER enters a colder, stronger chapter.',
    image: 'images/eras/red-era.png',
  },
  {
    id: 'green',
    name: 'Green',
    years: 'Late 2030–2038',
    character: 'Mature, wise',
    color: '#39E75F',
    question: 'Do You Trust Me?',
    description: 'In late 2030, X LOVER meets Zoya Noor. Her friendship helps him become wiser and more mature. Zoya is his best friend, NOT his girlfriend.',
    image: 'images/eras/green-era.png',
  },
  {
    id: 'blue',
    name: 'Blue',
    years: '2038+',
    character: 'Successful business leader',
    color: '#168CFF',
    question: 'Will You Grow With Me?',
    description: 'A future of success, business leadership, vision and meaningful achievements.',
    image: 'images/eras/blue-era.png',
  },
];

export interface SocialLink {
  platform: 'Facebook' | 'Instagram' | 'YouTube' | 'WhatsApp';
  label: string;
  url: string;
}

export const SOCIAL_LINKS = {
  xlOver: [
    { platform: 'Facebook', label: 'Facebook', url: 'https://www.facebook.com/share/1JVktxKWAn/' },
    { platform: 'Instagram', label: 'Instagram', url: 'https://www.instagram.com/xl_over_3.0?hvrq=MmtjdGhvZHlhaGs0' },
    { platform: 'YouTube', label: 'YouTube', url: 'https://youtube.com/@xlover-3.0?si=M1bJzZNqRYxPUZmX' },
    { platform: 'WhatsApp', label: 'WhatsApp', url: 'https://whatsapp.com/channel/0029Vb9h7JlDp2Q7sGvJG62s' },
  ],
  zoyaNoor: [
    { platform: 'Facebook', label: 'Facebook — Zoya Noor X', url: 'https://www.facebook.com/share/151dJwEvbAB/' },
    { platform: 'Instagram', label: 'Instagram — Zoya Noor X', url: 'https://www.instagram.com/zoyanoor_x?lqvp=ZzZrcm5xN2pyZzRv' },
    { platform: 'Instagram', label: 'Instagram — Zoya Mindset', url: 'https://www.instagram.com/zoya.mindset?bqrl=cXl5MjY4dmtodWVy' },
    { platform: 'Facebook', label: 'Facebook — Zoya Mindset', url: 'https://www.facebook.com/share/1JiYd1o5q6/' },
    { platform: 'YouTube', label: 'YouTube — Night Love Line', url: 'https://youtube.com/@nightlovelinemusic?si=eCHGc3_bltgSGBJM' },
    { platform: 'WhatsApp', label: 'WhatsApp — Zoya Prompt', url: 'https://whatsapp.com/channel/0029Vb8m66tFnSzIoWF3oy3G' },
  ],
  roohaniNoorani: [
    { platform: 'Facebook', label: 'Facebook — Roohani Noorani', url: 'https://www.facebook.com/share/1CYqsgpH4M/' },
    { platform: 'Instagram', label: 'Instagram — Roohani Noorani', url: 'https://www.instagram.com/roohaninoorani?gwpx=MXB6bXJybnB4Yjg4cA==' },
    { platform: 'YouTube', label: 'YouTube — Roohani Rani', url: 'https://youtube.com/@roohanirani?si=wrlQv7MPH5rkU9LA' },
    { platform: 'WhatsApp', label: 'WhatsApp — Roohani Prompt', url: 'https://whatsapp.com/channel/0029Vb9ZD5z4NVifyUSSOH10' },
  ],
} satisfies Record<string, SocialLink[]>;

export const assetPath = (path: string): string => `${import.meta.env.BASE_URL}${path}`;
