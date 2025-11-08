import React from 'react'
export default function Pagination({ page, totalPages, onPage }){
  if(totalPages<=1) return null
  const pages=[]; for(let i=1;i<=totalPages;i++) pages.push(i)
  return (<nav className="pagination" role="navigation" aria-label="Pagination">
    <button className="btn" onClick={()=>onPage(Math.max(1,page-1))} disabled={page===1}>Prev</button>
    {pages.map(n=>(<button key={n} className={['page',n===page?'active':''].join(' ')} onClick={()=>onPage(n)}>{n}</button>))}
    <button className="btn" onClick={()=>onPage(Math.min(totalPages,page+1))} disabled={page===totalPages}>Next</button>
  </nav>)
}
