import './projects.css'

const Projects = () => {
    return (
        <div className='container projects' data-aos="fade-up">
            <h4 className="projects__title">Projects</h4>
            <div className="projects__card">
                <h4 className="projects__name">Weather</h4>
                <p className="projects__desc">A fully functional website with weather forecasts</p>
                <a href="https://rgxzlol.github.io/Weather/dist/" target='_blank'><button className='projects__btn'>Check</button></a>
                <h6 className="projects__name_dop">Achievements:</h6>
                <ul className="projects__menu">
                    <li className="projects__key">Receiving API and data output</li>
                    <li className="projects__key">Changing the theme</li>
                    <li className="projects__key">Country search</li>
                    <li className="projects__key">Weekly forecast</li>
                </ul>
                <div className="projects__box">
                    <p className="projects__dop">HTML5</p>
                    <p className="projects__dop">SCSS</p>
                    <p className="projects__dop">JavaScript</p>
                    <p className="projects__dop">React</p>
                    <p className="projects__dop">API</p>
                    <p className="projects__dop">Redux</p>
                </div>
            </div>
            <div className="projects__card">
                <h4 className="projects__name">Pizza Shop</h4>
                <p className="projects__desc">Online pizza and grocery store. Register and log in. Then add products to your cart. You can also edit your profile.</p>
                <a href="https://rgxzlol.github.io/inet-shop/" target='_blank'><button className='projects__btn' >Check</button></a>
                <h6 className="projects__name_dop">Achievements:</h6>
                <ul className="projects__menu">
                    <li className="projects__key">Working with the server</li>
                    <li className="projects__key">Checking data before sending to the server</li>
                    <li className="projects__key">Pagination</li>
                    <li className="projects__key">Changing your profile</li>
                    <li className="projects__key">Skeleton of the page before it loads</li>
                </ul>
                <div className="projects__box">
                    <p className="projects__dop">HTML5</p>
                    <p className="projects__dop">SCSS</p>
                    <p className="projects__dop">TypeScript</p>
                    <p className="projects__dop">React</p>
                    <p className="projects__dop">API</p>
                    <p className="projects__dop">Zustand</p>
                </div>
            </div>
        </div>
    )
}

export default Projects