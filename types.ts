
export interface Memory {
  id: string;
  title: string;
  content: string;
  date: string;
  surprise?: string;
}

export type AppStage = 'entry' | 'journey' | 'poet' | 'finale';
