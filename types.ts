
export interface Position {
  x: number;
  y: number;
}

export interface Attempt {
  id: number;
  error: number;
}

export enum GameState {
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED'
}
