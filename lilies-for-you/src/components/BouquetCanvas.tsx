'use client'
import React from 'react'

function FlowerIcon({type}:{type:string}){
  if(type==='sunflower') return (
    <svg width="48" height="48" viewBox="0 0 24 24" className="pixel"><circle cx="12" cy="12" r="6" fill="#FDE68A" /><circle cx="12" cy="12" r="2" fill="#92400E" /></svg>
  )
  if(type==='rose') return (<svg width="48" height="48" viewBox="0 0 24 24" className="pixel"><rect x="6" y="6" width="12" height="12" fill="#FCA5A5"/></svg>)
  if(type==='lily') return (<svg width="48" height="48" viewBox="0 0 24 24" className="pixel"><rect x="6" y="6" width="12" height="12" fill="#C7F9CC"/></svg>)
  if(type==='tulip') return (<svg width="48" height="48" viewBox="0 0 24 24" className="pixel"><rect x="6" y="6" width="12" height="12" fill="#FBCFE8"/></svg>)
  return (<svg width="48" height="48" viewBox="0 0 24 24" className="pixel"><rect x="6" y="6" width="12" height="12" fill="#E9D5FF"/></svg>)
}

export default function BouquetCanvas({ flowers }:{ flowers:string[] }){
  return (
    <div className="card">
      <div className="flex flex-wrap gap-2 items-end justify-center">
        {flowers.length===0 && <div className="text-muted">No flowers yet — add some</div>}
        {flowers.map((f,idx)=> (
          <div key={idx} className="transform transition-all duration-300" style={{transform:`translateY(${(idx%3)*-4}px)`}}>
            <FlowerIcon type={f} />
          </div>
        ))}
      </div>
    </div>
  )
}
