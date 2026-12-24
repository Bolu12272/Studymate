import '../styles/SubjectDetail.css'
function SubjectDetail() {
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
                <button className='tab-button active' type='button'>
                    Overview
                </button>

                <button className='tab-button' type='button'>
                    Topics
                </button>

                <button className='tab-button' type='button'>
                    Study Sessions
                </button>

                <button className='tab-button' type='button'>
                    Recommended Books
                </button>
            </nav>

            <section className='subject-tab-content'>
                <h2>Subject Overview</h2>
                <p>Information about this subject will appear here.</p>
            </section>
        </main>
    )
}

export default SubjectDetail

