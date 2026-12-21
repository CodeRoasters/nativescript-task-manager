import { reducer } from '../src/app/services/reading.reducer';
const task={id:1,title:'Prueba',description:'Tarea',completed:false};
describe('Reading reducer',()=>{
 it('initializes empty',()=>expect(reducer(undefined,{type:'INIT'})).toEqual({reading:[]}));
 it('adds a task without mutating state',()=>{const state={reading:[]};expect(reducer(state,{type:'READ_NOW',task})).toEqual({reading:[task]});expect(state.reading).toEqual([]);});
 it('does not duplicate tasks',()=>{const state={reading:[task]};expect(reducer(state,{type:'READ_NOW',task})).toBe(state);});
 it('ignores unknown actions',()=>{const state={reading:[task]};expect(reducer(state,{type:'OTHER'})).toBe(state);});
});
