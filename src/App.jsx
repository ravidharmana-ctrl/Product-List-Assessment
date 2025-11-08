import React,{useEffect,useMemo,useState} from 'react'
import SearchBar from './components/SearchBar.jsx'
import ToggleView from './components/ToggleView.jsx'
import ProductTable from './components/ProductTable.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import ProductForm from './components/ProductForm.jsx'
import Pagination from './components/Pagination.jsx'
import { loadProducts } from './data.js'
const PAGE_SIZE=8
export default function App(){
  const [products,setProducts]=useState([])
  const [view,setView]=useState('list')
  const [query,setQuery]=useState('')
  const [page,setPage]=useState(1)
  const [editing,setEditing]=useState(null)
  useEffect(()=>{(async()=>{try{ setProducts(await loadProducts()) }catch(e){ console.error(e) }})()},[])
  const filtered=useMemo(()=>{const q=query.trim().toLowerCase(); if(!q) return products; return products.filter(p=>p.name.toLowerCase().includes(q))},[products,query])
  const totalPages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE))
  const paged=useMemo(()=>{const s=(page-1)*PAGE_SIZE; return filtered.slice(s,s+PAGE_SIZE)},[filtered,page])
  useEffect(()=>{ if(page>totalPages) setPage(1) },[query,totalPages,page])
  const handleSave=(payload)=>{ setProducts(prev=>{ if(payload.id!=null){ return prev.map(p=>p.id===payload.id?{...p,...payload}:p) } else { const nextId=prev.length?Math.max(...prev.map(p=>p.id||0))+1:1; return [...prev,{...payload,id:nextId}] } }); setEditing(null) }
  return (<div className="container"><div className="app-card">
    <header><div><h1>Product Manager</h1><div className="muted">List/Grid · 500ms search · Add & Edit · Pagination</div></div>
    <div className="row"><button className="btn primary" onClick={()=>setEditing({})}>Add Product</button></div></header>
    <div className="controls"><SearchBar onChange={setQuery} delay={500}/><div className="spacer"></div><ToggleView view={view} onChange={setView}/></div>
    <div className="content">
      {editing&&(<div style={{marginBottom:16,padding:16,border:'1px solid var(--border)',borderRadius:12}}>
        <div className="row" style={{justifyContent:'space-between',marginBottom:8}}><strong>{editing?.id?'Edit Product':'Add Product'}</strong><button className="btn ghost" onClick={()=>setEditing(null)}>Close</button></div>
        <ProductForm editing={editing?.id?editing:null} onSave={handleSave} onCancel={()=>setEditing(null)}/>
      </div>)}
      {view==='list'?<ProductTable products={paged} onEdit={setEditing}/>:<ProductGrid products={paged} onEdit={setEditing}/>}
      <Pagination page={page} totalPages={totalPages} onPage={setPage}/>
    </div>
  </div></div>)}
