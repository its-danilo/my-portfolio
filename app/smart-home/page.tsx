import type { Metadata } from 'next';
import SmartHomeContent from './content';

export const metadata: Metadata = {
  title: 'Smart Home | Danilo Leal',
  description:
    'The bulbs, the air conditioners and TVs of three rooms, the room camera and the PC in one local-only system with my own "when › if › do" automations: a Python service on a TV box home server, infrared codes built in-house, a GTK 4 desktop app and an Android app that draw the house in cross-section, lit like the real one, with no cloud.',
};

export default function SmartHomePage() {
  return <SmartHomeContent />;
}
