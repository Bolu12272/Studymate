import '../styles/Subjects.css'
import { useSubjects } from '../context/SubjectContext'
import { Link } from 'react-router-dom'

function Subjects() {
    const { subjects } = useSubjects()

    return (
        <main className="subjects-page">
            <section className="subjects-header">
                <div className="subjects-heading">
                    <h1>My Subjects</h1>
                    <p>Manage all your subjects in one place.</p>
                </div>

                <button className="add-subject-btn">
                    + Add Subject
                </button>
            </section>

            <div className='subjects-grid'>
                {subjects.map((subject) => (
                    <Link
                        to={`/subjects/${subject.id}`}
                        className='subject-card-link'
                        >

                        
                        <article className='subject-card' key={subject.id}>
                            <h2>{subject.name}</h2>
                            <p>{subject.description}</p>
                            <span className='subject-code'>
                                {subject.code}
                            </span>
                            <p>{subject.topics.length}</p>
                        </article>
                    </Link>
                ))}


            </div>
        </main>
    )
}

export default Subjects