export function cls(...args){return args.filter(Boolean).join(' ')}
export function debounce(fn, delay){let t;return (...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),delay)}}
