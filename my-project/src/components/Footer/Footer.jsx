import React from 'react'
import './Footer.css'
import './Footer.media.css'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n/18in.js';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <div>
        <div className="footer">
            <div className="container">
              <div className="footerBlock1">
                <h1 className="home-hero-h1">{t("KAJO")}©</h1>
              </div>
              <div className="footerBlock-2">
                <div className="footerInfos">
                  <p style={{ color: '#0E101199', fontSize: '25px' }} className="home-hero-text-p">({t("Pages")})</p>
                  <ul>
                    <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t("Home")}</Link></li>
                    <li><Link to='/services'>{t("Service")}</Link></li>
                    <li><Link to='/studio'>{t("Studio")}</Link></li>
                    <li><Link to={'/contact'}>{t("Contact")}</Link></li>
                  </ul>
                </div>
                <div className="footerInfos">
                  <p style={{ color: '#0E101199', fontSize: '25px' }} className="home-hero-text-p">(CMS)</p>
                  <ul>
                    <li><Link to='/projects'>{t("Work")}</Link></li>
                    <li><Link>{t("Work Single")}</Link></li>
                    <li><Link to='/journal'>{t("Blog")}</Link></li>
                    <li><Link>{t("Blog Single")}</Link></li>
                  </ul>
                </div>
                <div className="footerInfos">
                <p style={{ color: '#0E101199', fontSize: '25px' }} className="home-hero-text-p">({t("Utility Pages")})</p>
                  <ul>
                    <li><Link>404</Link></li>
                    <li><Link>{t("Licensing")}</Link></li>
                  </ul>
                </div>
                <div className="footerInfos">
                <p style={{ color: '#0E101199', fontSize: '25px' }} className="home-hero-text-p">({t("Socials")})</p>
                  <ul>
                    <li><Link>{t("Instagram")}</Link></li>
                    <li><Link>{t("Behance")}</Link></li>
                    <li><Link>{t("Dribbble")}</Link></li>
                  </ul>
                </div>
              </div>
              <div className="footerBlock-3">
                <p><Link>{t("By Gola Templates")}</Link></p>
                <p>
                  <Link onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                  {t("Back to Top")}
                  </Link>
                </p>

              </div>
        </div>
        </div>
        
    </div>
  )
}

export default Footer