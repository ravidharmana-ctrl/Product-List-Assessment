import React from 'react'
import { cls } from '../utils'
export default function ToggleView({ view, onChange }){
  return (<div className="toggle" role="tablist" aria-label="Toggle view">
    <button className={cls(view==='list'&&'active')} onClick={()=>onChange('list')} role="tab" aria-selected={view==='list'}>List</button>
    <button className={cls(view==='grid'&&'active')} onClick={()=>onChange('grid')} role="tab" aria-selected={view==='grid'}>Grid</button>
  </div>)
}
