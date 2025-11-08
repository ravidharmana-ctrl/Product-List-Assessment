import React from 'react'
export default function ProductGrid({ products, onEdit }){
  return (<div className="grid" role="list">
    {products.length===0?(<div>No products found.</div>):products.map(p=>(
      <article key={p.id} className="card" role="listitem" aria-label={p.name}>
        <header>
          <div className="row" style={{justifyContent:'space-between'}}>
            <strong>{p.name}</strong>
            <span className={`badge ${p.stock>0?'in':'out'}`}>{p.stock>0?'In stock':'Out of stock'}</span>
          </div>
          <div className="category">{p.category}</div>
        </header>
        <div className="price">₹ {Number(p.price).toLocaleString('en-IN')}</div>
        <div className="row" style={{gap:8}}>
          {p.isActive===false && <span className="badge out">Inactive</span>}
          {Array.isArray(p.tags)&&p.tags.slice(0,3).map((t,i)=><span key={i} className="badge">{t}</span>)}
        </div>
        {p.description && <p className="muted">{p.description}</p>}
        <div className="row" style={{justifyContent:'flex-end'}}>
          <button className="btn" onClick={()=>onEdit(p)}>Edit</button>
        </div>
      </article>
    ))}
  </div>)
}
