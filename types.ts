
export enum NoteColor {
  GREEN = 'green',
  YELLOW = 'yellow',
  RED = 'red',
}

export interface Note {
  id: string;
  content: string;
  color: NoteColor;
  timestamp: number;
}
