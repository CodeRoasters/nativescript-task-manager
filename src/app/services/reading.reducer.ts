import type { Task } from './task.service';
export interface State { reading: Task[] }
export interface Action { type: string; task?: Task }
export function reducer(state:State={reading:[]},action:Action):State {
 if(action.type==='READ_NOW' && action.task && !state.reading.some(t=>t.id===action.task!.id)) return {reading:[...state.reading,action.task]};
 return state;
}
