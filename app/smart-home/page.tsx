import type { Metadata } from 'next';
import SmartHomeContent from './content';

export const metadata: Metadata = {
  title: 'Smart Home | Danilo Leal',
  description:
    'My bedroom bulb, the room camera and my own "when this, do that" automations in one local-only system: a Python service on my PC, a GTK 4 desktop app and an Android app, with no cloud.',
};

export default function SmartHomePage() {
  return <SmartHomeContent />;
}
