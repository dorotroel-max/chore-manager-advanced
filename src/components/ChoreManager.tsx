import React, { useState } from 'react'
import { Chore } from '../types'
import ChoreForm from './ChoreForm'
import ChoreCard from './ChoreCard'
import { useLocalStorage } from '../hooks/useLocalStorage'

import { DndContext, closestCenter } from '@dnd-kit/core'
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import SortableItem from './SortableItem'

export default function ChoreManager() {
  const [chores, setChores] = useLocalStorage<Chore[]>('chores_v2', [])
  const [editing, setEditing] = useState<Chore | null>(null)
  const [filter, setFilter] = useState<'all'|'active'|'completed'>('all')

  const handleSave = (data: Omit<Chore, 'completed'> & { id?: string }) => {
    if (data.id) {
      setChores(prev => prev.map(p => p.id === data.id ? { ...p, ...data } : p))
      setEditing(null)
    } else {
      const newChore: Chore = { id: String(Date.now()), completed: false, ...data }
      setChores(prev => [...prev, newChore])
    }
  }

  const handleDelete = (id: string) => setChores(prev => prev.filter(c => c.id !== id))
  const handleEdit = (c: Chore) => setEditing(c)
  const toggle = (id: string) => setChores(prev => prev.map(p => p.id === id ? { ...p, completed: !p.completed } : p))

  const handleDragEnd = (event: any) => {
    const { active, over } = event
    if (!over) return
    if (active.id !== over.id) {
      const oldIndex = chores.findIndex(c => c.id === active.id)
      const newIndex = chores.findIndex(c => c.id === over.id)
      setChores(prev => arrayMove(prev, oldIndex, newIndex))
    }
  }

  const visible = chores.filter(c => filter === 'all' ? true : filter === 'active' ? !c.completed : !!c.completed)

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">House Chore Manager</h1>

      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <ChoreForm onSave={handleSave} editing={editing} onCancel={() => setEditing(null)} />
        <div className="bg-white p-4 rounded-2xl shadow h-full">
          <h3 className="text-lg font-semibold mb-3">Stats & Filters</h3>
          <div className="text-sm text-gray-600 mb-2">Total: {chores.length}</div>
          <div className="flex gap-2 mb-2">
            <button onClick={() => setFilter('all')} className="px-3 py-1 border rounded">All</button>
            <button onClick={() => setFilter('active')} className="px-3 py-1 border rounded">Active</button>
            <button onClick={() => setFilter('completed')} className="px-3 py-1 border rounded">Completed</button>
          </div>
          <div className="text-xs text-gray-500">Drag to reorder. Data saved to localStorage.</div>
        </div>
      </div>

      <div className="w-full max-w-3xl">
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={chores.map(c => c.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {visible.map(c => (
                <SortableItem key={c.id} id={c.id}>
                  <ChoreCard chore={c} onEdit={handleEdit} onDelete={handleDelete} onToggle={toggle} />
                </SortableItem>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  )
}
