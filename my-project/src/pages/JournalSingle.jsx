import React from 'react'
import './JournalSingle.css'
import './JournalSingle.media.css'
import { useParams, Link } from 'react-router-dom'
import journal from '../JournalData/JournalData'
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/18in.js';

const JournalSingle = () => {
  const { id } = useParams()
  const article = journal.find((item) => item.id.toString() === id)
  const { t } = useTranslation();

  if (!article) {
    return <div style={{ color: 'white' }}>{t('Journal not found')}</div>
  }

  return (
    <div>
      <div className="home-header">
        <div className="journal-header-img">
          <img src={article.img} alt={t(article.nameKey)} />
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
                  <Link to='/contact'>{t('Let’s Talk')}</Link>
                </button>
              </nav>
            </div>

            <div className="journal-single-text">
              <div className="journal-single-text-img">
                <img src={article.img} alt={t(article.nameKey)} />
              </div>

              <h1 className="journal-single-h1">{t(article.nameKey)}</h1>
              <br />
              <p id='journal-single-card-p'>{t(article.textKey)}</p>

              <div className="journal-single-text-main">
                <br />
                <h2 id='journal-single-card-h3'>{t(article.mainText1Key)}</h2>
                <br />
                <p className="home-about-p">{t(article.info1Key)}</p>
                <br />
                <p className="home-about-p">{t(article.info2Key)}</p>
                <br />
                <p className="home-about-p">{t(article.info3Key)}</p>

                <br /><br />
                <h2 id='journal-single-card-h3'>{t(article.mainText2Key)}</h2>
                <br />
                <p className="home-about-p">{t(article.info4Key)}</p>
                <br />
                <p className="home-about-p">{t(article.info5Key)}</p>
                <br />
                <p className="home-about-p">{t(article.info6Key)}</p>

                <br /><br />
                <h2 id='journal-single-card-h3'>{t(article.mainText3Key)}</h2>
                <br />
                <p className="home-about-p">{t(article.info7Key)}</p>
                <br />
                <p className="home-about-p">{t(article.info8Key)}</p>
                <br />
                <p className="home-about-p">{t(article.info9Key)}</p>

                <br /><br />
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JournalSingle
