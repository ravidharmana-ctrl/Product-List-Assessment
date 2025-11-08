export async function loadProducts(){
  const res = await fetch('/products.json')
  if(!res.ok) throw new Error('Failed to load products.json')
  const data = await res.json()
  return data.map(p=>({
    id:p.id, name:p.name, price:Number(p.price)||0, category:p.category||'Uncategorized',
    stock:Number(p.stock)||0, description:p.description||'', isActive: typeof p.isActive==='boolean'?p.isActive:true,
    tags:Array.isArray(p.tags)?p.tags:[]
  }))
}
