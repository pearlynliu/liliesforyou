import React from 'react'
import BouquetCanvas from '../../components/BouquetCanvas'
import { loadBouquet } from '../../lib/localStorage'


export default function Preview(){
  const data = loadBouquet()
  const flowers = data?.flowers || []
  const message = data?.message || ''
  return (
    <div className="space-y-4">
      <h2 className="text-2xl">Preview</h2>
      <BouquetCanvas flowers={flowers} />
      <div className="card">
        <strong>Message</strong>
        <p className="mt-2">{message || 'No message yet'}</p>
      </div>
    </div>
  )
}
