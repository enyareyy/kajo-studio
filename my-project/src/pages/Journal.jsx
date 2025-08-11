import React from 'react'
import './Journal.css'
import './Journal.media.css'
import Header from '../components/Header/Header'
import journal from '../JournalData/JournalData'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/18in.js';

const Journal = () => {
  const { t } = useTranslation()

  return (
    <div className='Journal'>
      <Header/>
      <div style={{color:'white'}} className="container">  
        <h1 className="home-pages-h1">{t("JOURNAL")}</h1>
        <p className='home-pages-p'>
          {t("Explore insights, tips, and trends to")} <br /> {t("elevate your brand strategy.")}
        </p> 
        <br />
      </div> 

      <div className="testimonials-grid">
        {journal.map((item) => (
          <div key={item.id} className="Team-card" id={`journal-cards-${item.id}`}>
            <Link to={`/journal/${item.id}`}>
              <div className="Team-Img">
                <img src={item.img} alt={t(item.nameKey)} />
              </div>
              <div className="Team-card-text">
                <div className="container">
                  <p id='journal-cardP' className='home-hero-text-p'>
                    {t(item.directionKey)}
                  </p> 
                  <br />
                  <h4 id='journal-card-h3'>{t(item.nameKey)}</h4>
                  <br />
                  <p id='journal-card-p' className='testimonial-card-p'>
                    {t(item.textKey)}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Journal