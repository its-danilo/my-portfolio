import type { Metadata } from 'next';
import DragoleContent from './content';

export const metadata: Metadata = {
  title: 'Dragole | Danilo Leal',
  description:
    'A water reminder for Android where the bottle on the screen is the clock. Reminders spread over the day, get more dramatic when ignored and recalculate at every bottle. Kotlin and Jetpack Compose, with no account, no server and no internet permission.',
};

export default function DragolePage() {
  return <DragoleContent />;
}
