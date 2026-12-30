import '../styles/SubjectDetail.css'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSubjects } from '../context/SubjectContext'
import { Trash2 } from 'lucide-react'

function SubjectDetail() {
    const { id } = useParams()
    const { subjects, addTopic, toggleTopic, editTopic, deleteTopic, editSubject } = useSubjects()

    const [showEditSubjectForm, setShowEditSubjectForm] = useState(false)

    const [editSubjectName, setEditSubjectName] = useState('')
    const [editSubjectCode, setEditSubjectCode] = useState('')
    const [editSubjectDescription, setEditSubjectDescription] = useState('')
    const subject = subjects.find((subject) => subject.id === Number(id))
    
    const [activeTab, setActiveTab] = useState('overview')
    const [topicName, setTopicName] = useState('')
    const [editingTopicId, setEditingTopicId ] = useState(null)
    const [editedTopicName, setEditedTopicName ] = useState('')
    
    if (!subject) {
        return <p>Subject Not Found.</p>
    }

    function handleAddTopic(e,){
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
        const confirmed = window.confirm('Are you sure you want to delete this topic?')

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

    return (
        <main className='subject-detail-page'>
            <header className='subject-detail-header'>
                <a href='/subjects' className='back-link'>
                    ← Back to Subjects
                </a>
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
                <form className='add-subject-form' onSubmit={handleSaveSubject}>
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
                    className= {`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                    type='button'
                    onClick={() => setActiveTab('overview')}>
                    Overview
                </button>

                <button 
                    className= {`tab-button ${activeTab === 'topics' ? 'active' : ''}`}
                    type='button'
                    onClick={() => setActiveTab('topics')}
                >
                    Topics
                </button>

                <button 
                    className= {`tab-button ${activeTab === 'sessions' ? 'active' : ''}`}
                    type='button'
                    onClick={() => setActiveTab('sessions')}>
                    Study Sessions
                </button>

                <button 
                className={`tab-button ${activeTab === 'books' ? 'active' : ''}`} 
                type='button'
                onClick={() => setActiveTab('books')}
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

                        <form className='add-topic-form' onSubmit={handleAddTopic}>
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

                                                    <button type='button' onClick={handleCancelEdit}>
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
                        <p>Your planned study sessions will appear here</p>
                    </>
                )}

                {activeTab === 'books' && (
                    <>
                        <h2>Recommended books</h2>
                        <p>Recommended books for this subject will appear here.</p>
                    </>
                )}

                
            </section>
        </main>
    )
}

export default SubjectDetail

