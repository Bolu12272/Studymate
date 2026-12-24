import '../styles/Subjects.css'
function Subjects() {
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
                <article className='subject-card'>
                    <h2>Mathematics</h2>
                    <p>Explore algebra, calculus, 
                        geometry and other mathematical concepts</p>
                    <span className='subject-code'>MTH 201</span>
                    <p>12 topics in total</p>
                    <p>8  of 12 topics completed</p>

                    
                    <div className='progress-track'>
                        <div className='progress-fill'>

                        </div>
                    </div>
                </article>

                <article className='subject-card'>
                    <h2>Physics</h2>
                    <p>Study motion, forces, energy, 
                        electricity and the 
                        fundamental laws governing the physical world.</p>
                    <span className='subject-code'>PHY 201</span>
                    <p>10 topics in total</p>
                    <p>4 of 10 topics completed</p>
                    
                    <div className='progress-track'>
                        <div className='progress-fill physics-progress'>

                    </div>
                </div>

                </article>


            </div>
        </main>
    )
}

export default Subjects