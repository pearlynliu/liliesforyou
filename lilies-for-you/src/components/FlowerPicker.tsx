'use client'
import React from 'react'

const FLOWERS = ['rose','lily','sunflower','tulip','daisy'] as const

export default function FlowerPicker({ onAdd }:{ onAdd:(name:string)=>void }){
  return (
    <div className="grid grid-cols-5 gap-3">
      {FLOWERS.map(f=> (
        <button key={f} onClick={()=>onAdd(f)} className="p-3 rounded-md bg-white shadow-sm">
          <div className="w-16 h-16 flex items-center justify-center">
            <img src={`/flowers/${f}.svg`} alt={f} className="w-12 h-12 pixel" />
          </div>
          <div className="text-xs mt-1 text-center capitalize">{f}</div>
        </button>
      ))}
    </div>
  )
}
