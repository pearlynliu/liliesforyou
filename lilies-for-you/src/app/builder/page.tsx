'use client'
import React, { useState, useEffect } from 'react'
import FlowerPicker from '../../components/FlowerPicker'
import BouquetCanvas from '../../components/BouquetCanvas'
import MessageInput from '../../components/MessageInput'
import { saveBouquet, loadBouquet } from '../../lib/localStorage'

export default function Builder(){
  const [flowers,setFlowers] = useState<string[]>(() => {
    try {
      const d = loadBouquet()
      return d?.flowers || []
    } catch {
      return []
    }
  })

  const [message,setMessage] = useState<string>(() => {
    try {
      const d = loadBouquet()
      return d?.message || ''
    } catch {
      return ''
    }
  })


  function addFlower(name:string){ setFlowers(prev=>[...prev,name]) }
  function removeLast(){ setFlowers(prev=>prev.slice(0,-1)) }
  function save(){ saveBouquet({ flowers, message }) }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl">Create your bouquet</h2>
      <FlowerPicker onAdd={addFlower} />
      <BouquetCanvas flowers={flowers} />
      <MessageInput value={message} onChange={setMessage} />
      <div className="flex gap-2">
        <button onClick={save} className="px-4 py-2 rounded bg-green-100">Save to device</button>
        <button onClick={removeLast} className="px-4 py-2 rounded bg-gray-100">Undo last</button>
      </div>
    </div>
  )
}
