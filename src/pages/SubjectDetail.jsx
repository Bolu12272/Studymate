
import '../styles/SubjectDetail.css'
import { useState,useEffect, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useSubjects } from '../context/SubjectContext'
import { Trash2 } from 'lucide-react'


function SubjectDetail() {
    const { id } = useParams()

    const {
        subjects,
        addTopic,
        toggleTopic,
        editTopic,
        deleteTopic,
        editSubject,
        addSession,
        editSession,
        deleteSession,
        toggleSessionCompleted
    } = useSubjects()

    const [showEditSubjectForm, setShowEditSubjectForm] = useState(false)

    const [editSubjectName, setEditSubjectName] = useState('')
    const [editSubjectCode, setEditSubjectCode] = useState('')
    const [editSubjectDescription, setEditSubjectDescription] = useState('')

    const subject = subjects.find(
        (subject) => subject.id === Number(id)
    )

    const [activeTab, setActiveTab] = useState('overview')

    const [topicName, setTopicName] = useState('')
    const [editingTopicId, setEditingTopicId] = useState(null)
    const [editedTopicName, setEditedTopicName] = useState('')

    const [sessionTitle, setSessionTitle] = useState('')
    const [sessionDate, setSessionDate] = useState('')
    const [sessionTime, setSessionTime] = useState('')
    const [sessionHours, setSessionHours] = useState('')
    const [sessionMinutes, setSessionMinutes] = useState('')

    const [editingSessionId, setEditingSessionId] = useState(null)

    const [editedSessionTitle, setEditedSessionTitle] = useState('')
    const [editedSessionDate, setEditedSessionDate] = useState('')
    const [editedSessionTime, setEditedSessionTime] = useState('')
    const [editedSessionHours, setEditedSessionHours] = useState('')
    const [editedSessionMinutes, setEditedSessionMinutes] = useState('')

    const [books, setBooks] = useState([])
    const [booksLoading, setBooksLoading] = useState(false)
    const [booksError, setBooksError] = useState('')
    const [academicLevel, setAcademicLevel] = useState('Secondary School')

    const fetchRecommendedBooks = useCallback(async () =>  {
        

        try {
            const response = await fetch(
                `https://openlibrary.org/search.json?q=${encodeURIComponent(`${subject.name} ${academicLevel} textbook`)}&fields=key,title,author_name,first_publish_year,cover_i&limit=12`
            )

            if (!response.ok) {
                throw new Error('Failed to fetch recommended books.')
            }

            const data = await response.json()

            setBooks(data.docs || [])

        } catch (error) {
            setBooksError(error.message)
        } finally {
            setBooksLoading(false)
        }
    }, [subject?.name, academicLevel])

    useEffect(() => {
        if (activeTab === 'books' && subject?.name) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            fetchRecommendedBooks()
        }
    }, [activeTab, subject?.name, fetchRecommendedBooks])

    if (!subject) {
        return <p>Subject Not Found.</p>
    }

    // Format duration into hours and minutes
    function formatDuration(totalMinutes) {
        const hours = Math.floor(Number(totalMinutes) / 60)
        const minutes = Number(totalMinutes) % 60

        if (hours === 0) {
            return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`
        }

        if (minutes === 0) {
            return `${hours} ${hours === 1 ? 'hour' : 'hours'}`
        }

        return `${hours} ${hours === 1 ? 'hour' : 'hours'} ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`
    }

    function handleAddTopic(e) {
        e.preventDefault()

        if (!topicName.trim()) return

        addTopic(subject.id, topicName.trim())
        setTopicName('')
    }

    function handleEditTopic(e, topicId) {
        e.preventDefault()

        if (!editedTopicName.trim()) return

        editTopic(subject.id, topicId, editedTopicName.trim())

        setEditingTopicId(null)
        setEditedTopicName('')
    }

    function handleCancelEdit() {
        setEditingTopicId(null)
        setEditedTopicName('')
    }

    function handleDeleteTopic(topicId) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this topic?'
        )

        if (confirmed) {
            deleteTopic(subject.id, topicId)
        }
    }

    function handleOpenSubjectEdit() {
        setEditSubjectName(subject.name)
        setEditSubjectCode(subject.code)
        setEditSubjectDescription(subject.description)

        setShowEditSubjectForm(true)
    }

    function handleSaveSubject(e) {
        e.preventDefault()

        if (
            !editSubjectName.trim() ||
            !editSubjectCode.trim() ||
            !editSubjectDescription.trim()
        ) {
            return
        }

        editSubject(
            subject.id,
            editSubjectName.trim(),
            editSubjectCode.trim(),
            editSubjectDescription.trim()
        )

        setShowEditSubjectForm(false)
    }

    function handleAddSession(e) {
        e.preventDefault()

        const hours = Number(sessionHours || 0)
        const minutes = Number(sessionMinutes || 0)

        const totalMinutes = hours * 60 + minutes

        if (
            !sessionTitle.trim() ||
            !sessionDate ||
            !sessionTime ||
            totalMinutes < 1 ||
            hours < 0 ||
            minutes < 0 ||
            minutes > 59
        ) {
            return
        }

        addSession(subject.id, {
            title: sessionTitle.trim(),
            date: sessionDate,
            time: sessionTime,
            duration: totalMinutes
        })

        setSessionTitle('')
        setSessionDate('')
        setSessionTime('')
        setSessionHours('')
        setSessionMinutes('')
    }

    function handleStartEditSession(session) {
        setEditingSessionId(session.id)

        setEditedSessionTitle(session.title)
        setEditedSessionDate(session.date)
        setEditedSessionTime(session.time)

        const totalMinutes = Number(session.duration)

        setEditedSessionHours(
            Math.floor(totalMinutes / 60)
        )

        setEditedSessionMinutes(
            totalMinutes % 60
        )
    }

    function handleSaveSession(e) {
        e.preventDefault()

        const hours = Number(editedSessionHours || 0)
        const minutes = Number(editedSessionMinutes || 0)

        const totalMinutes = hours * 60 + minutes

        if (
            !editedSessionTitle.trim() ||
            !editedSessionDate ||
            !editedSessionTime ||
            totalMinutes < 1 ||
            hours < 0 ||
            minutes < 0 ||
            minutes > 59
        ) {
            return
        }

        editSession(subject.id, editingSessionId, {
            title: editedSessionTitle.trim(),
            date: editedSessionDate,
            time: editedSessionTime,
            duration: totalMinutes
        })

        handleCancelSessionEdit()
    }

    function handleCancelSessionEdit() {
        setEditingSessionId(null)

        setEditedSessionTitle('')
        setEditedSessionDate('')
        setEditedSessionTime('')
        setEditedSessionHours('')
        setEditedSessionMinutes('')
    }

    function handleDeleteSession(sessionId) {
        const confirmed = window.confirm(
            'Are you sure you want to delete this study session?'
        )

        if (confirmed) {
            deleteSession(subject.id, sessionId)
        }
    }

    return (
        <main className='subject-detail-page'>

            <header className='subject-detail-header'>

                <Link to='/subjects' className='back-link'>
                    ← Back to Subjects
                </Link>

                <div className='subject-heading'>
                    <h1>{subject.name}</h1>
                    <p>{subject.description}</p>
                </div>

                <button
                    className='subject-edit-button'
                    type='button'
                    onClick={handleOpenSubjectEdit}
                >
                    Edit Subject
                </button>

            </header>

            {showEditSubjectForm && (
                <form
                    className='add-subject-form'
                    onSubmit={handleSaveSubject}
                >
                    <h2>Edit Subject</h2>

                    <input
                        type='text'
                        placeholder='Subject Name'
                        value={editSubjectName}
                        onChange={(e) => setEditSubjectName(e.target.value)}
                    />

                    <input
                        type='text'
                        placeholder='Course Code'
                        value={editSubjectCode}
                        onChange={(e) => setEditSubjectCode(e.target.value)}
                    />

                    <textarea
                        placeholder='Subject Description'
                        value={editSubjectDescription}
                        onChange={(e) => setEditSubjectDescription(e.target.value)}
                    />

                    <button type='submit'>Save Changes</button>

                    <button
                        type='button'
                        onClick={() => setShowEditSubjectForm(false)}
                    >
                        Cancel
                    </button>
                </form>
            )}

            <nav className='subject-tabs'>

                <button
                    className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                    type='button'
                    onClick={() => setActiveTab('overview')}
                >
                    Overview
                </button>

                <button
                    className={`tab-button ${activeTab === 'topics' ? 'active' : ''}`}
                    type='button'
                    onClick={() => setActiveTab('topics')}
                >
                    Topics
                </button>

                <button
                    className={`tab-button ${activeTab === 'sessions' ? 'active' : ''}`}
                    type='button'
                    onClick={() => setActiveTab('sessions')}
                >
                    Study Sessions
                </button>

                <button
                    className={`tab-button ${activeTab === 'books' ? 'active' : ''}`}
                    type='button'
                    onClick={() => {
                        setBooksLoading(true)
                        setBooksError('')
                        setActiveTab('books')
                    }}
                >
                    Recommended Books
                </button>

            </nav>

            <section className='subject-tab-content'>

                {activeTab === 'overview' && (
                    <>
                        <h2>Subject Overview</h2>
                        <p>{subject.description}</p>
                        <p>Subject Code: {subject.code}</p>
                        <p>Total Topics: {subject.topics.length}</p>
                    </>
                )}

                {activeTab === 'topics' && (
                    <>
                        <h2>Topics</h2>

                        <form
                            className='add-topic-form'
                            onSubmit={handleAddTopic}
                        >
                            <input
                                type='text'
                                placeholder='Enter topic name'
                                value={topicName}
                                onChange={(e) => setTopicName(e.target.value)}
                            />

                            <button type='submit'>Add Topic</button>
                        </form>

                        {subject.topics.length === 0 ? (
                            <p>No topics added yet.</p>
                        ) : (
                            <ul className='topic-list'>

                                {subject.topics.map((topic) => (
                                    <li className='topic-item' key={topic.id}>

                                        <input
                                            type='checkbox'
                                            checked={topic.completed}
                                            onChange={() => toggleTopic(subject.id, topic.id)}
                                        />

                                        {editingTopicId === topic.id ? (
                                            <form
                                                className='topic-edit-form'
                                                onSubmit={(e) => handleEditTopic(e, topic.id)}
                                            >
                                                <input
                                                    type='text'
                                                    value={editedTopicName}
                                                    onChange={(e) => setEditedTopicName(e.target.value)}
                                                    autoFocus
                                                />

                                                <button type='submit'>Save</button>

                                                <button
                                                    type='button'
                                                    onClick={handleCancelEdit}
                                                >
                                                    Cancel
                                                </button>
                                            </form>
                                        ) : (
                                            <>
                                                <span className={topic.completed ? 'topic-name completed' : 'topic-name'}>
                                                    {topic.name}
                                                </span>

                                                <span className={topic.completed ? 'topic-status completed-status' : 'topic-status pending-status'}>
                                                    {topic.completed ? 'Completed' : 'Pending'}
                                                </span>

                                                <button
                                                    type='button'
                                                    onClick={() => {
                                                        setEditingTopicId(topic.id)
                                                        setEditedTopicName(topic.name)
                                                    }}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type='button'
                                                    className='delete-topic-button'
                                                    onClick={() => handleDeleteTopic(topic.id)}
                                                >
                                                    <Trash2 size={15} />
                                                    Delete
                                                </button>
                                            </>
                                        )}

                                    </li>
                                ))}

                            </ul>
                        )}
                    </>
                )}

                {activeTab === 'sessions' && (
                    <>
                        <h2>Study Sessions</h2>

                        <form
                            className='add-session-form'
                            onSubmit={handleAddSession}
                        >

                            <input
                                type='text'
                                placeholder='Session Title'
                                value={sessionTitle}
                                onChange={(e) => setSessionTitle(e.target.value)}
                            />

                            <input
                                type='date'
                                value={sessionDate}
                                onChange={(e) => setSessionDate(e.target.value)}
                            />

                            <input
                                type='time'
                                value={sessionTime}
                                onChange={(e) => setSessionTime(e.target.value)}
                            />

                            <input
                                type='number'
                                placeholder='Hours'
                                min='0'
                                value={sessionHours}
                                onChange={(e) => setSessionHours(e.target.value)}
                            />

                            <input
                                type='number'
                                placeholder='Minutes'
                                min='0'
                                max='59'
                                value={sessionMinutes}
                                onChange={(e) => setSessionMinutes(e.target.value)}
                            />

                            <button type='submit'>
                                Add Study Session
                            </button>

                        </form>

                        {(subject.sessions || []).length === 0 ? (
                            <p>No study sessions planned yet.</p>
                        ) : (
                            <ul className='session-list'>

                                {subject.sessions.map((session) => (
                                    <li
                                        className={session.completed
                                            ? 'session-item completed-session'
                                            : 'session-item'}
                                        key={session.id}
                                    >

                                        {editingSessionId === session.id ? (
                                            <form
                                                className='session-edit-form'
                                                onSubmit={handleSaveSession}
                                            >

                                                <input
                                                    type='text'
                                                    value={editedSessionTitle}
                                                    onChange={(e) => setEditedSessionTitle(e.target.value)}
                                                />

                                                <input
                                                    type='date'
                                                    value={editedSessionDate}
                                                    onChange={(e) => setEditedSessionDate(e.target.value)}
                                                />

                                                <input
                                                    type='time'
                                                    value={editedSessionTime}
                                                    onChange={(e) => setEditedSessionTime(e.target.value)}
                                                />

                                                <input
                                                    type='number'
                                                    placeholder='Hours'
                                                    min='0'
                                                    value={editedSessionHours}
                                                    onChange={(e) => setEditedSessionHours(e.target.value)}
                                                />

                                                <input
                                                    type='number'
                                                    placeholder='Minutes'
                                                    min='0'
                                                    max='59'
                                                    value={editedSessionMinutes}
                                                    onChange={(e) => setEditedSessionMinutes(e.target.value)}
                                                />

                                                <button type='submit'>
                                                    Save Changes
                                                </button>

                                                <button
                                                    type='button'
                                                    onClick={handleCancelSessionEdit}
                                                >
                                                    Cancel
                                                </button>

                                            </form>
                                        ) : (
                                            <>
                                                <h3>{session.title}</h3>

                                                <p>Date: {session.date}</p>
                                                <p>Time: {session.time}</p>

                                                <p>
                                                    Duration: {formatDuration(session.duration)}
                                                </p>

                                                <label className='session-completion'>
                                                    <input
                                                        type='checkbox'
                                                        checked={Boolean(session.completed)}
                                                        onChange={() => toggleSessionCompleted(subject.id, session.id)}
                                                    />

                                                    <span className={session.completed
                                                        ? 'session-status completed-status'
                                                        : 'session-status pending-status'}
                                                    >
                                                        {session.completed ? 'Completed' : 'Pending'}
                                                    </span>
                                                </label>

                                                <button
                                                    type='button'
                                                    onClick={() => handleStartEditSession(session)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type='button'
                                                    className='delete-session-button'
                                                    onClick={() => handleDeleteSession(session.id)}
                                                >
                                                    <Trash2 size={15} />
                                                    Delete
                                                </button>
                                            </>
                                        )}

                                    </li>
                                ))}

                            </ul>
                        )}
                    </>
                )}

                {activeTab === 'books' && (
                    <>
                        <h2>Recommended Books</h2>

                        <div className='academic-level-filter'>
                            <label htmlFor='academic-level'>
                                Academic Level:
                            </label>

                            <select
                                id='academic-level'
                                value={academicLevel}
                                onChange={(e) => {
                                    setBooksLoading(true)
                                    setBooksError('')
                                    setAcademicLevel(e.target.value)
                                }}
                            >
                                <option value='Secondary School'>
                                    Secondary School
                                </option>

                                <option value='University'>
                                    University
                                </option>
                            </select>
                        </div>

                        {booksLoading && (
                            <p>Loading recommended books...</p>
                        )}

                        {booksError && (
                            <p>{booksError}</p>
                        )}

                        {!booksLoading && !booksError && books.length === 0 && (
                            <p>No recommended books found for this subject.</p>
                        )}

                        {!booksLoading && !booksError && books.length > 0 && (
                            <div className='books-list'>
                                {books.map((book) => (
                                    <div className='book-card' key={book.key}>
                                        {book.cover_i ? (
                                        <img
                                            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                                            alt={`Cover of ${book.title}`}
                                            className='book-cover'
                                        />
                                    ) : (
                                        <div className='book-cover-placeholder'>
                                            No Cover Available
                                        </div>
                                    )}
                                        <h3>{book.title}</h3>
                                        <p>
                                            Author: {book.author_name?.join(', ') || 'Unknown author'}
                                        </p>

                                        <p>
                                            First Published: {book.first_publish_year || 'Not available'}
                                        </p>

                                        <a
                                            href={`https://openlibrary.org${book.key}`}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='view-book-button'
                                        >
                                            View Book
                                        </a>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}

            </section>

        </main>
    )
}

export default SubjectDetail
