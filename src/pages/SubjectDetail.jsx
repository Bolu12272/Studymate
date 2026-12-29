import '../styles/SubjectDetail.css'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSubjects } from '../context/SubjectContext'

function SubjectDetail() {
    const { id } = useParams()
    const { subjects, addTopic, toggleTopic } = useSubjects()
    const subject = subjects.find((subject) => subject.id === Number(id))
    
    const [activeTab, setActiveTab] = useState('overview')
    const [topicName, setTopicName] = useState('')
    
    if (!subject) {
        return <p>Subject Not Found.</p>
    }

    function handleAddTopic(e){
        e.preventDefault()

        if (!topicName.trim()) return

        addTopic(subject.id, topicName.trim())
        setTopicName('')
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

                <button className='subject-edit-button' type='button'>
                    Edit Subject
                </button>
            </header>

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

                                           <span className={topic.completed ? 'topic-name completed' : 'topic-name'}>
                                                {topic.name}
                                           </span>

                                           <span className={topic.completed ? 'topic-status completed-status' : 'topic-status pending-status'}>
                                                {topic.completed ? 'Completed' : 'Pending'}
                                           </span>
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

