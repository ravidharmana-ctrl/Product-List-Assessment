import React from 'react'
export default function ProductTable({ products, onEdit }){
  return (<div className="table-wrap" role="region" aria-label="Products table">
    <table><thead><tr><th>Name</th><th>Category</th><th>Price (₹)</th><th>Stock</th><th>Active</th><th>Actions</th></tr></thead>
    <tbody>{products.length===0?(<tr><td colSpan="6">No products found.</td></tr>):products.map(p=>(
      <tr key={p.id}><td>{p.name}</td><td>{p.category}</td><td className="price">{Number(p.price).toLocaleString('en-IN')}</td>
      <td>{p.stock??0}</td><td>{p.isActive===false?'No':'Yes'}</td><td><div className="toolbar">
      <button className="btn" onClick={()=>onEdit(p)}>Edit</button></div></td></tr>))}</tbody></table></div>)
}
