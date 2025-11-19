import Head from 'next/head'
import {useEffect, useState} from 'react'
import axios from 'axios'

export default function Home(){
  const [products, setProducts] = useState([])
  useEffect(()=>{ axios.get('/api/products').then(r=>setProducts(r.data)) },[])
  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <Head><title>Vitolio — Beauty & Fitness</title></Head>
      <header className="max-w-5xl mx-auto flex justify-between items-center">
        <div>
          <h1 style={{fontSize:28,fontWeight:700}}>Vitolio — Beauty & Fitness</h1>
          <p style={{color:'#666'}}>Curated beauty & recovery products</p>
        </div>
        <div style={{textAlign:'right',fontSize:12,color:'#444'}}>
          <div>Contact: vitolio2025@gmail.com</div>
          <div>Phone: +1 575-463-4841</div>
        </div>
      </header>
      <main style={{maxWidth:900,margin:'28px auto',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:16}}>
        {products.map(p=>(
          <article key={p.id} style={{background:'#fff',padding:12,borderRadius:12,boxShadow:'0 6px 18px rgba(0,0,0,0.06)'}}>
            <img src={p.image} alt={p.title} style={{width:'100%',height:160,objectFit:'cover',borderRadius:8}}/>
            <h2 style={{marginTop:10,fontSize:16}}>{p.title}</h2>
            <p style={{color:'#666'}}>{p.tagline}</p>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:10}}>
              <div style={{fontWeight:700}}>${p.price}</div>
              <button onClick={()=>alert('Demo buy — connect Stripe to accept payments')} style={{padding:'8px 12px',borderRadius:8,border:'1px solid #ddd'}}>Buy</button>
            </div>
          </article>
        ))}
      </main>
      <footer style={{textAlign:'center',color:'#888',marginTop:30}}>© {new Date().getFullYear()} Vitolio Vitolio</footer>
    </div>
  )
}
