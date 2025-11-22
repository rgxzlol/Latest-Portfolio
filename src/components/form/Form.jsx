import { useForm, ValidationError } from '@formspree/react';
import './form.css';
import mark from '../../assets/img/map-pin-svgrepo-com.svg';
import paper from '../../assets/img/paper-hand-drawn-symbol-svgrepo-com.svg';
import github from '../../assets/img/github-svgrepo-com.svg';
import link from '../../assets/img/linkedin-svgrepo-com.svg';
import tg from '../../assets/img/telegram-svgrepo-com.svg';

const Form = () => {
    const [state, handleSubmit] = useForm("mnnrdvey");

    return (
        <div className='form' data-aos="fade-up">
            <div className="form__card">
                <div className="form__color">
                    <div className="form__red"></div>
                    <div className="form__yellow"></div>
                    <div className="form__green"></div>
                </div>
                <div className="form__box">
                    <p className="form__text_green">$ contact --info</p>
                    <h4 className="form__title">Let's Connect</h4>
                </div>
                <div className="form__box">
                    <p className="form__text_green">$ location --current</p>
                    <h6 className="form__location">
                        <img className='form__img' src={mark} alt="" />Uzbekistan, Tashkent
                    </h6>
                </div>
                <div className="form__box">
                    <p className="form__text_green">$ contact --email</p>
                    <a target='_blank' href='https://mail.google.com/mail/?view=cm&fs=1&to=nazar28082009@gmail.com' className='form__btn'>
                        nazar28082009@gmail.com
                    </a>
                </div>
                <div className="form__box">
                    <p className="form__text_green">$ cat resume.pdf</p>
                    <a href='../../assets/resume_english (1).pdf' download target='_blank' className='form__btn'>
                        <img className='form__img' src={paper} alt="" />Download Resume
                    </a>
                </div>
                <div className="form__box">
                    <p className="form__text_green">$ ls ./social-links</p>
                    <div className="form__box2">
                        <a target='_blank' href='https://github.com/rgxzlol' className='form__a_link'>
                            <div className="form__img_box">
                                <img className='form__img_dop' src={github} alt="" />
                            </div>
                            <div className="form__dop">
                                <p className="form__link_dop">Github</p>
                                <p className="form__link">@rgxzlol</p>
                            </div>
                        </a>
                        <a target='_blank' href='https://www.linkedin.com/in/%D0%BD%D0%B0%D0%B7%D0%B0%D1%80-%D0%B1%D0%B0%D0%B9%D0%BC%D0%B0%D0%BD%D0%BE%D0%B2-64033639a/' className='form__a_link'>
                            <div className="form__img_box">
                                <img className='form__img_dop' src={link} alt="" />
                            </div>
                            <div className="form__dop">
                                <p className="form__link_dop">LinkedIn</p>
                                <p className="form__link">Baymanov Nazar</p>
                            </div>
                        </a>
                        <a target='_blank' href='https://t.me/rgxzlol' className='form__a_link'>
                            <div className="form__img_box">
                                <img className='form__img_dop' src={tg} alt="" />
                            </div>
                            <div className="form__dop">
                                <p className="form__link_dop">Telegram</p>
                                <p className="form__link">@rgxzlol</p>
                            </div>
                        </a>
                    </div>
                </div>

                <div className="form__card_box">
                    <p className="form__text_green">$ send-message</p>

                    {state.succeeded ? (
                        <p className="form__text_green">Thanks for your message!</p>
                    ) : (
                        <form className='form__form' onSubmit={handleSubmit}>
                            <label className="form__label">
                                <p className="form__text_green_small">$ name:</p>
                                <input className='form__input' type="text" name="name" required />
                                <ValidationError prefix="Name" field="name" errors={state.errors} />
                            </label>
                            <label className="form__label">
                                <p className="form__text_green_small">$ email:</p>
                                <input className='form__input' type="email" name="email" required />
                                <ValidationError prefix="Email" field="email" errors={state.errors} />
                            </label>
                            <label className="form__label">
                                <p className="form__text_green_small">$ message:</p>
                                <textarea className="form__input big" name="message" required />
                                <ValidationError prefix="Message" field="message" errors={state.errors} />
                            </label>
                            <button className="form__btn_form" type="submit" disabled={state.submitting}>
                                SendMessage()
                            </button>
                        </form>
                    )}
                </div>

            </div>
        </div>
    )
}

export default Form;
