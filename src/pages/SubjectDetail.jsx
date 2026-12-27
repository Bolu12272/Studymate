import '../styles/SubjectDetail.css'
import { useState } from 'react'
function SubjectDetail() {
    const [activeTab, setActiveTab] = useState('overview')
    return (
        <main className='subject-detail-page'>
            <header className='subject-detail-header'>
                <a href='/subjects' className='back-link'>
                    ← Back to Subjects
                </a>
                <div className='subject-heading'>
                    <h1>Subject Details</h1>
                    <p>View topics, study sessions and recommended books.</p>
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
                        <p>Information about this subject will appear here.</p>
                    </>
                )}

                {activeTab === 'topics' && (
                    <>
                        <h2>Topics</h2>
                        <p>Topics for this subject will appear here</p>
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

