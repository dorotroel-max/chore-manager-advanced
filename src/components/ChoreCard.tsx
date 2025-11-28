import React from 'react'
import { Chore } from '../types'
import { format, parseISO } from 'date-fns'

type Props = {
  chore: Chore
  onEdit: (c: Chore) => void
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export default function ChoreCard({ chore, onEdit, onDelete, onToggle }: Props) {
  return (
    <div className="bg-white p-3 rounded-2xl shadow flex justify-between items-start">
      <div>
        <div className="flex items-center gap-3">
          <input type="checkbox" checked={!!chore.completed} onChange={() => onToggle(chore.id)} />
          <h4 className={`font-semibold ${chore.completed ? 'line-through text-gray-400' : ''}`}>{chore.title}</h4>
        </div>
        <p className="text-sm text-gray-600">{chore.description}</p>
        <div className="text-xs text-gray-500 mt-1">
          <span>{chore.category}</span>
          {chore.dueDate ? <span> • Due {format(parseISO(chore.dueDate), 'MMM d, yyyy')}</span> : null}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <button onClick={() => onEdit(chore)} className="text-sm px-3 py-1 bg-yellow-400 rounded">Edit</button>
        <button onClick={() => onDelete(chore.id)} className="text-sm px-3 py-1 bg-red-500 text-white rounded">Delete</button>
      </div>
    </div>
  )
}
