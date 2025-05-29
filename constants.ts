
import { NoteColor } from './types';

interface ColorTheme {
  bg: string;
  text: string;
  border: string;
  name: string;
  headerBg: string;
  headerText: string;
}

export const NOTE_COLORS: Record<NoteColor, ColorTheme> = {
  [NoteColor.GREEN]: { 
    bg: 'bg-green-700', 
    text: 'text-green-50', 
    border: 'border-green-500', 
    name: 'Verd',
    headerBg: 'bg-green-600',
    headerText: 'text-white'
  },
  [NoteColor.YELLOW]: { 
    bg: 'bg-yellow-600', 
    text: 'text-yellow-50', 
    border: 'border-yellow-400', 
    name: 'Groc',
    headerBg: 'bg-yellow-500',
    headerText: 'text-black' 
  },
  [NoteColor.RED]: { 
    bg: 'bg-red-700', 
    text: 'text-red-50', 
    border: 'border-red-500', 
    name: 'Vermell',
    headerBg: 'bg-red-600',
    headerText: 'text-white'
  },
};

export const UBUNTU_ORANGE = 'bg-orange-500';
export const UBUNTU_DARK_GRAY = 'bg-gray-800'; // Main "window" background
export const UBUNTU_MEDIUM_GRAY = 'bg-gray-700'; // Title bar, other elements
export const UBUNTU_WINDOW_BORDER = 'border-gray-600';

export const COLOR_SORT_ORDER: NoteColor[] = [NoteColor.RED, NoteColor.YELLOW, NoteColor.GREEN];
