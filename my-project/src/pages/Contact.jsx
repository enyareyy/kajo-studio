import React, { useState } from 'react';
import './Contact.css';
import './Contact.media.css';
import Contact1 from '../assets/Contact1.png';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/18in.js';

const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existing = JSON.parse(localStorage.getItem('contacts')) || [];
    existing.push(formData);
    localStorage.setItem('contacts', JSON.stringify(existing));

    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <div>
      <div className="home-header">
        <div className="Contact-header-img">
          <img src={Contact1} alt="" />
        </div>

        <div className="home-header-text">
          <div className="text-wrapper">
            <div className="mini-header">
              <nav>
                <ul className="mini-header-ul">
                  <Link to='/projects'><li>{t('Projects')}</li></Link>
                  <Link to='/services'><li>{t('Services')}</li></Link>
                  <Link to='/studio'><li>{t('Studio')}</li></Link>
                  <Link to='/journal'><li>{t('Journal')}</li></Link>
                  <div className="translate">
                    <span onClick={() => i18n.changeLanguage("en")}>EN</span>
                    <span>|</span>
                    <span onClick={() => i18n.changeLanguage("ru")}>RU</span>
                  </div>
                </ul>
                <button className="mini-header-btn">
                  <Link to='/contact'>{t("Let’s Talk")}</Link>
                </button>
              </nav>
            </div>

            <div className="Contact-single-text">
              <div className="Contact-single-text-img">
                <img src={Contact1} alt="" />
              </div>

              <h1 className="Contact-hero-h1">
                {t("Let’s")} <br /> {t("Talk")}
              </h1>
              <br />
              <div className="Contact-input">
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="input-row">
                    <div className='input-row-Contact'>
                      <p className="home-hero-text-p">{t("(Name)")}</p>
                      <input
                        type="text"
                        placeholder={`    ${t("First Name")}`}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className='input-row-Contact'>
                      <p className="home-hero-text-p">{t("(Email)")}</p>
                      <input
                        type="email"
                        placeholder={`    ${t("Email Address")}`}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <textarea
                    placeholder={`    ${t("Your Message")}`}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                  <button type="submit">{t("Send Message")}</button>
                </form>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

