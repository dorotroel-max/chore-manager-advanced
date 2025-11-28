import React, { useState, useEffect } from 'react'
import { Chore } from '../types'

type Props = {
  onSave: (c: Omit<Chore, 'id' | 'completed'> & { id?: string }) => void
  editing?: Chore | null
  onCancel?: () => void
}

const categories = ['Kitchen', 'Living Room', 'Bathroom', 'Laundry', 'Outdoor']

export default function ChoreForm({ onSave, editing, onCancel }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [dueDate, setDueDate] = useState<string>('')

  useEffect(() => {
    if (editing) {
      setTitle(editing.title)
      setDescription(editing.description || '')
      setCategory(editing.category || categories[0])
      setDueDate(editing.dueDate || '')
    } else {
      setTitle('')
      setDescription('')
      setCategory(categories[0])
      setDueDate('')
    }
  }, [editing])

  const submit = () => {
    if (!title.trim()) return
    onSave({ id: editing?.id, title: title.trim(), description: description.trim(), category, dueDate })
    setTitle('')
    setDescription('')
    setCategory(categories[0])
    setDueDate('')
  }

  return (
    <div className="bg-white p-4 rounded-2xl shadow w-full">
      <h3 className="text-lg font-semibold mb-2">{editing ? 'Edit Chore' : 'Add Chore'}</h3>
      <input className="w-full p-2 border rounded mb-2" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="w-full p-2 border rounded mb-2" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <div className="flex gap-2 mb-2">
        <select className="p-2 border rounded" value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="date" className="p-2 border rounded" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <button onClick={submit} className="px-4 py-2 bg-blue-600 text-white rounded">{editing ? 'Update' : 'Add'}</button>
        {onCancel && <button onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>}
      </div>
    </div>
  )
}
