import './header.css'
import img from '../../assets/img/фон.png'

const Header = () => {
    return (
        <div className='header' data-aos="fade-up">
            <img className='header__img' src={img} alt="" />
            <div className="container header__dop">
                <div className="header__box2">
                    <div className="header__box">
                        <div className="header__color">
                            <div className="header__red"></div>
                            <div className="header__yellow"></div>
                            <div className="header__green"></div>
                        </div>
                        <p className="header__dol">$ whoami</p>
                        <h2 className="header__name">Baymanov Nazar</h2>
                        <p className="header__desc">Junior Front-end Engineer</p>
                        <p className="header__dol">$ skills</p>
                        <div className="header__box box3">
                            <p className="header__skills">HTML5</p>
                            <p className="header__skills">CSS3</p>
                            <p className="header__skills">JavaScript</p>
                            <p className="header__skills">React</p>
                            <p className="header__skills">API</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header