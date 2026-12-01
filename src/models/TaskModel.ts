import type { TaskStateModel } from './TaskStateModel';

export type TaskModel = {
  id: string;
  title: string;
  duration: number;
  startDate: number;
  completedDate: number | null;
  interruptedDate: number | null;
  type: keyof TaskStateModel['config'];
};
