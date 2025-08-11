import React from 'react'
import './Header.css'
import './Header.media.css'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n/18in.js';

const Header = () => {
    const { t } = useTranslation();
  return (
    <div>
            <div className="header">
                <div className="container">
                    <div className="header-Blocks">
                        <div className="nav-logo">
                    <Link to='/'><p>{t('KAJO')}</p></Link>
                </div>
                <nav>
                    <ul className="mini-header-ul">
                    <Link to='/projects'><li>{t('Projects')}</li></Link>
            <Link to='/services'><li>{t('Services')}</li></Link>
            <Link  to='/studio'><li>{t('Studio')}</li></Link>
            <Link to='/journal'><li>{t('Journal')}</li></Link>
            <div className="translate">
  <span onClick={() => i18n.changeLanguage("en")}>EN</span>
  <span>|</span>
  <span onClick={() => i18n.changeLanguage("ru")}>RU</span>
</div>

                    </ul> 
                </nav>    
                <button className="mini-header-btn"><Link to='/contact'>{t('Let’s Talk')}</Link></button>
                    </div>
                
                </div>
            </div>
    </div>
  )
}

export default Header