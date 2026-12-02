import type { Metadata } from 'next';
import SmartHomeContent from './content';

export const metadata: Metadata = {
  title: 'Smart Home | Danilo Leal',
  description:
    'My bedroom bulb, the room camera, the TV box home server and a Pico W watchdog in one local-only system, with my own "when this, do that" automations: a Python service on my PC, a GTK 4 desktop app and one Android app for the whole house, with no cloud.',
};

export default function SmartHomePage() {
  return <SmartHomeContent />;
}
