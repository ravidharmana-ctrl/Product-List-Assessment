import React,{useMemo} from 'react'
import { debounce } from '../utils'
export default function SearchBar({ onChange, defaultValue='', delay=500 }){
  const debounced = useMemo(()=>debounce(onChange, delay),[onChange,delay])
  return (<div className="search" role="search">
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5ZM9.5 14A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14Z"/></svg>
    <input placeholder="Search products by name..." defaultValue={defaultValue} onChange={(e)=>debounced(e.target.value)} aria-label="Search products by name"/></div>)
}
