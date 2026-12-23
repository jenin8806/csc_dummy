import React from 'react';
import { Instagram, Linkedin } from 'lucide-react';

const profiles = [
  { name: 'LinkedIn', Icon: Linkedin, href: 'https://www.linkedin.com/company/cyber-security-club-itnu/' },
  { name: 'Instagram', Icon: Instagram, href: 'https://instagram.com/csc.itnu' }
];

export default function SocialLinks({ className }) {
  return profiles.map(({ name, Icon, href }) => (
    <a key={name} href={href} target="_blank" rel="noopener noreferrer"
      className={className} title={name} aria-label={`Cyber Security Club on ${name}`}>
      <Icon aria-hidden="true" />
    </a>
  ));
}
