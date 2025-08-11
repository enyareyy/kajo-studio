import React from 'react'
import './Studio.css'
import './Studio.media.css'
import team from '../teamData/teamData'
import awards from '../awardsDatas/awardsData'
import Header from '../components/Header/Header'
import ahojKajoBigImg from '../assets/ahojKajoBigImg.png'
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/18in.js';

const Studio = () => {  
  const { t } = useTranslation();
  return (
    <div className='Studio'>
        <Header/>
        <div className="Studio-Head">
          <div className="container">
            <h1 className="home-pages-h1">AHOJ KAJO </h1>
            <p className='home-pages-p'>
            {t("Discover our mission, values, & the")} <br /> 
            {t("passionate team behind our success.")}
            </p>
            <br />
          </div>
          <div className="Studio-Head-Img">
            <img src={ahojKajoBigImg} alt="" />
            </div>
            </div>
        
            <div className="container">
        <div className="home-projects-head">
      <div className="home-projects-pages">
        <p className="home-hero-text-p">({t("Our Team")})</p>
        <p className="home-hero-text-p">(01)</p>
      </div>
      <div className="team-h1">
        <h1 className="home-pages-h1">{t("CREATIVE MINDS")} <br /> {t("BEHIND SUCCESS")} </h1>
      </div>
    </div>
    </div>
    <br />
    <div className="testimonials-grid">
      {team.map((member) => (
        <div key={member.id} className="Team-card">
          <div className="Team-Img">
            <img src={member.img}/>
          </div>
          <div className="Team-card-text">
            <div className="container">
              <p className='home-hero-text-p' style={{ fontSize: '14px' }}>
                {t(member.roleKey)}
              </p> 
              <br />
              <h3>{t(member.nameKey)}</h3>
              <br />
              <p className='testimonial-card-p'>
                {t(member.infoKey)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
    
    <div className="container">
            <div className="home-projects-head">
            <div className="home-projects-pages">
              <p className="home-hero-text-p">({t("What we achieved")})</p>
              <p className="home-hero-text-p">(02)</p>
            </div>
            <h1 className="home-pages-h1">{t("Awards &")}<br />
            {t("Recognition")}</h1>
            <p className='home-pages-p' >{t("We’re a studio with diverse roots")} <br />
            {t("that want to help companies.")}</p>
          </div>
          </div>

          <div className="studio-roots">
            
            <div className="studio-root1">
            {awards.map((award) => (   
    <div key={award.id} className="awards-card" id={`awards-${award.id}`}>
      <p className='award-card-logo'>{t(award.logoKey)}</p>
      <div className="awards-text1">
        <h2>{t(award.awardNameKey)}</h2>
        <p>{t(award.nameKey)}</p>
        </div>
        <div className="awards-text2">
          <p>{t(award.certificateKey)}</p>
          <span>{t(award.infoKey)}</span>
        </div>
        </div>
        ))}
            </div>

            <div className="studio-root2">
              <div className="awards-lists">
                <div className="awards-list">
                <h1 className='brand-strategy-block-1-h1'>{t("Branding")} <br />
                {t("Awards")}</h1>
                <br />
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Brand Excellence Awards")}</p>
                <span className="home-hero-text-p">(2024)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Iconic Identity Awards")}</p>
                <span className="home-hero-text-p">(2024)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Visionary Brand Honors")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Golden Mark Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Brand Innovation Awards")}</p>
                <span className="home-hero-text-p">(2022)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Signature Branding Awards")}</p>
                <span className="home-hero-text-p">(2021)</span>
                </div>
                <br />

              </div>
              <div className="awards-list">

              <h1 className='brand-strategy-block-1-h1'>{t("Website")} <br />
                {t("Awards")}</h1>
                <br />
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Digital Masterpiece Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Web Excellence Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Pixel Perfection Honors")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Innovation in Web Design Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Best in User Experience Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Interactive Design Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <br />

              </div>
              <div className="awards-list">


              <h1 className='brand-strategy-block-1-h1'>UI/UX <br />
                {t("Awards")}</h1>
                <br />
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("User Experience Excellence Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Intuitive Interface Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Seamless Design Honors")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("UX Innovation Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Flawless Interaction Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <div className="line"></div>
                <br />
                <div className="award-list-one">
                  <p className='award-text-h2'>{t("Human-Centered Design Awards")}</p>
                <span className="home-hero-text-p">(2023)</span>
                </div>
                <br />


              </div>
              </div>
              
            </div>
          </div>






        </div>
)
}

export default Studio