import React, { useState, useRef } from 'react';

// EVENT HANDLING 
// Component declaration with destructured props
let Taskcard = ({ task, ontoggle, onDelete, onEdit }) => {
    // Local state: is this card in edit mode 
    let [isEditing, setIsEditing] = useState(false);
    // Local state: current value of the edit input 
    let [editText, setEditText] = useState(task.text);
    // Ref to focus the <input> when editing begins 
    const inputRef = useRef(null);

    // Handler 1: double-click to enter mode
    let handleDoubleClick = () => {
        setIsEditing(true);
        setTimeout(() => inputRef.current?.focus(), 0);
    };

    // Handler 2: save the edited text
    let handlesave = () => {
        if (editText.trim()) {
            onEdit(task.id, editText);
            setIsEditing(false);
        } else {
            // Revert if empty
            setEditText(task.text);
            setIsEditing(false);
        }
    };

    // Handler 3: keyboard navigation in edit input 
    let handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handlesave();
        } else if (e.key === "Escape") {
            setIsEditing(false);
            setEditText(task.text);
        }
    };

    return (
        <div 
            className={`task-card ${task.completed ? "completed" : ""}`}
            onDoubleClick={handleDoubleClick}
        >
            {/* checkbox input */}
            <input 
                type="checkbox" 
                checked={task.completed}
                onChange={() => ontoggle(task.id)}
                onClick={(e) => e.stopPropagation()}
            />

            {/* Conditional render: edit input or display text */}
            {isEditing ? (
                <input
                    ref={inputRef}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={handlesave}
                    onKeyDown={handleKeyPress}
                    className="edit-input"
                />
            ) : (
                <span className='task-text'>{task.text}</span>
            )}

            <div className='task-actions'>
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsEditing(true);
                        setTimeout(() => inputRef.current?.focus(), 0);
                    }}
                    className='edit-btn'
                >
                    Edit
                </button>

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(task.id);
                    }}
                    className='delete-btn'
                >
                    delete
                </button>
            </div>
        </div>
    );
};

export default Taskcard;