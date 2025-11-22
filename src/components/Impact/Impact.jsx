import './impact.css'

const Impact = () => {
    return (
        <div className='impact ' data-aos="fade-up">
            <div className="container">


                <h4 className="impact__title">Impact & Achievements</h4>

                <div className="impact__section">
                    <h6 className="impact__name">HTML</h6>

                    <div className="impact__grid">
                        <div className="impact__card">
                            <span className="impact__span">Technical quality of code</span>
                            <li className="impact__ach">I used BEM methodology to structure HTML and CSS, which made the project easier to maintain</li>
                            <li className="impact__ach">Created a fully responsive HTML structure without using frameworks</li>
                            <li className="impact__ach">I use correct semantic tags, which improves SEO and accessibility</li>
                        </div>

                        <div className="impact__card">
                            <span className="impact__span">User experience and interface</span>
                            <li className="impact__ach">Created validable HTML forms</li>
                            <li className="impact__ach">Improved page visual structure</li>
                            <li className="impact__ach">Implemented adaptive markup for all devices</li>
                        </div>
                    </div>
                </div>

                {/* --- CSS block --- */}
                <div className="impact__section">
                    <h6 className="impact__name">CSS</h6>
                    <div className="impact__grid">
                        <div className="impact__card">
                            <span className="impact__span">Technical quality and optimization</span>
                            <li className="impact__ach">I use BEM/CSS methodology for modularity</li>
                            <li className="impact__ach">I use CSS variables</li>
                            <li className="impact__ach">Pseudo-elements and classes to improve UI</li>
                        </div>

                        <div className="impact__card">
                            <span className="impact__span">Visual style and UX</span>
                            <li className="impact__ach">Responsive layouts for all devices</li>
                            <li className="impact__ach">CSS transitions and transforms</li>
                            <li className="impact__ach">Smooth hover effects and animations</li>
                        </div>
                    </div>
                </div>

                {/* --- JS block --- */}
                <div className="impact__section">
                    <h6 className="impact__name">JavaScript</h6>
                    <div className="impact__grid">
                        <div className="impact__card">
                            <span className="impact__span">Technical skills and logic</span>
                            <li className="impact__ach">Functions, arrays, objects</li>
                            <li className="impact__ach">Understand DOM & events</li>
                            <li className="impact__ach">Using loops, conditions, error handling</li>
                        </div>

                        <div className="impact__card">
                            <span className="impact__span">Interactivity & UX</span>
                            <li className="impact__ach">Form validation</li>
                            <li className="impact__ach">localStorage usage</li>
                            <li className="impact__ach">Improved notifications & UX</li>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Impact;
