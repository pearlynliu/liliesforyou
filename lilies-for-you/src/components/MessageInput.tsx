'use client'
import React from 'react'

export default function MessageInput({ value, onChange }:{ value:string, onChange:(v:string)=>void }){
  return (
    <div className="space-y-2">
      <label className="text-sm">Short message</label>
      <textarea value={value} onChange={e=>onChange(e.target.value)} className="w-full p-3 rounded-md border" rows={3} maxLength={280} />
    </div>
  )
}
