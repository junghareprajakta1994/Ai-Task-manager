import { useState } from 'react'


function TaskList({ tasks, onDelete, onComplete }) {
    const [selectedTasks, setSelectedTasks] = useState({})

    const handleToggleSelect = (id) => {
        setSelectedTasks((prev) => ({
            ...prev,
            [id]: !prev[id],
        }))
    }

    return (
        <div className="task-container">
            <h2 className="task-title">Task List</h2>

            <ul className="task-list">
                {tasks.map((t) => (
                    <li
                        key={t.id}
                        className={`task-item ${t.completed ? 'completed' : ''}`}
                    >
                        <label className="task-label">
                            <input
                                type="checkbox"
                                checked={!!selectedTasks[t.id]}
                                onChange={() => handleToggleSelect(t.id)}
                            />
                            <span>{t.completed ? '✅ ' : ''}{t.text}</span>
                        </label>

                        {selectedTasks[t.id] && (
                            <div className="task-actions">

                                {/* Complete Button */}
                                <button
                                    onClick={() => onComplete(t.id)}
                                    disabled={t.completed}
                                    className={`complete-btn ${t.completed ? 'completed' : ''}`}
                                >
                                    {t.completed ? 'Completed ✅' : '✓ Complete'}
                                </button>

                                {/* Delete Button (hide after complete) */}
                                    {!t.completed && (
                                        <button
                                            onClick={() => onDelete(t.id)}
                                            className="delete-btn"
                                        >
                                         Delete
                                        </button>
                                    )}

                                {/* Edit Button (ALWAYS visible) */}
                                <button
                                     onClick={(newText) => onEdit(t.id, newText)}
                                     className="edit-btn"
                                >
                                    Edit ✏️
                                </button>

                            </div>
        
                        )}

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TaskList