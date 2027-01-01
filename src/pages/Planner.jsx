import { useState, useEffect } from 'react'
import '../styles/planner.css'
function Planner() {
    const [sessions, setSessions] = useState(() => {
        const saved =
        localStorage.getItem('sessions')
        return saved ? JSON.parse(saved) :[]})

        useEffect(() => {
            localStorage.setItem('sessions',JSON.stringify(sessions))
            },[sessions])
    const [subject, setSubject] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [error, setError] = useState('')
    const [editingid, setEditingid] = useState(null)

    const handleAdd =(e) => {
        e.preventDefault()
        if (!subject || !date || !time) {
            setError('Please fill in the subject,date, and time')
            return
        }
        setError('')
        
        if (editingid !== null) {
            setSessions(
                sessions.map((session) =>
                session.id === editingid 
                ? {...session, subject, date, time}
                : session
            )
            )
            setEditingid(null)
            setSubject('')
            setDate('')
            setTime('')
            return
        }

        const newSession = {
            id: Date.now(),subject, date, time
        }
        setSessions([...sessions, newSession])
        setSubject('')
        setDate('')
        setTime('')
    }

    const handleDelete = (id) => {
        setSessions(sessions.filter((session) => 
            session.id !==id))
    }

    const handleEdit = (session) => {
        setSubject(session.subject)
        setDate(session.date)
        setTime(session.time)
        setEditingid(session.id)
        setError('')

    }
    return (
        <div className="planner-page">
           <h1>Study Planner</h1>

           <form onSubmit={handleAdd}>
            <input 
            type="text"
            placeholder="subject"
            value={subject}
            onChange={(e) =>
            setSubject(e.target.value)}
            />

            <input
            type="date"
            value={date}
            onChange={(e) =>
                setDate(e.target.value)} 
            />
            <input
            type="time"
            value={time}
            onChange={(e) =>
          setTime(e.target.value)}
           /> 
           {error && <p className="error-message">{error}</p>} 
           <button type="submit">
            {editingid ? 'Update Session' : 'Add Session'}</button>
           </form>
           <div className="session-list">
            {sessions.length === 0 && (
                <p className="empty-message">No sessions yet. Add your first study session above</p>
            )}
            {sessions.map((session) => (
                <div key={session.id}
                className="session-card">
                    <h3>{session.subject}</h3>
                    <p>{session.date} at {session.time}</p>

                    <button className='edit-btn' onClick={() => handleEdit(session)}>Edit</button>

                    <button type='button' className='delete-btn' onClick={() =>
                handleDelete(session.id)}>Delete</button> 
                    </div>
                ))}
                
           </div>
        </div>
        

    )
    }
export default Planner