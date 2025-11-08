import React,{useEffect,useMemo,useState} from 'react'
const empty={id:null,name:'',price:'',category:'',stock:'',description:'',isActive:true,tags:[]}
export default function ProductForm({ onSave, editing, onCancel }){
  const [form,setForm]=useState(empty); const [errors,setErrors]=useState({})
  useEffect(()=>{ if(editing){ setForm({
    id: editing.id??null, name: editing.name??'', price: editing.price??'',
    category: editing.category??'', stock: editing.stock??'',
    description: editing.description??'', isActive: editing.isActive!==undefined?editing.isActive:true,
    tags: Array.isArray(editing.tags)?editing.tags:[]
  })} else setForm(empty)},[editing])
  const validate=useMemo(()=>d=>{const e={}; if(!d.name?.trim())e.name='Name is required'
    if(d.price===''||d.price===null||isNaN(Number(d.price)))e.price='Valid number is required'
    if(!d.category?.trim())e.category='Category is required'
    if(d.stock!==''&&isNaN(Number(d.stock)))e.stock='Stock must be a number'; return e},[])
  const handleChange=(e)=>{const {name,value,type,checked}=e.target
    if(type==='checkbox') return setForm(f=>({...f,[name]:checked}))
    setForm(f=>({...f,[name]: name in {price:1,stock:1}?value.replace(/[^0-9]/g,''):value}))}
  const handleSubmit=(e)=>{e.preventDefault(); const em=validate(form); setErrors(em); if(Object.keys(em).length)return
    const payload={...form, price:Number(form.price), stock:form.stock===''?0:Number(form.stock), tags:Array.isArray(form.tags)?form.tags:[]}
    onSave(payload) }
  return (<form className="form" onSubmit={handleSubmit} noValidate>
    <div className="field"><label htmlFor="name">Name *</label><input id="name" name="name" value={form.name} onChange={handleChange}/>{errors.name&&<span className="error">{errors.name}</span>}</div>
    <div className="field"><label htmlFor="price">Price (₹) *</label><input id="price" name="price" inputMode="numeric" value={form.price} onChange={handleChange}/>{errors.price&&<span className="error">{errors.price}</span>}</div>
    <div className="field"><label htmlFor="category">Category *</label><input id="category" name="category" value={form.category} onChange={handleChange}/>{errors.category&&<span className="error">{errors.category}</span>}</div>
    <div className="field"><label htmlFor="stock">Stock</label><input id="stock" name="stock" inputMode="numeric" value={form.stock} onChange={handleChange}/>{errors.stock&&<span className="error">{errors.stock}</span>}</div>
    <div className="field"><label htmlFor="isActive">Active</label><input id="isActive" type="checkbox" name="isActive" checked={!!form.isActive} onChange={handleChange}/></div>
    <div className="field full"><label htmlFor="description">Description</label><textarea id="description" name="description" rows="3" value={form.description} onChange={handleChange}/></div>
    <div className="row" style={{justifyContent:'flex-end'}}>{editing&&<button type="button" className="btn" onClick={onCancel}>Cancel</button>}<button type="submit" className="btn success">{editing?'Update Product':'Add Product'}</button></div>
  </form>)}
