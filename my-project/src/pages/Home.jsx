import React from 'react'
import './Home.css'
import './Home.media.css'
import projects from '../projectsData/ProjectsData'
import clients from '../clientsData/clientsData'
import { Link } from 'react-router-dom'
import ImageWrapper from '../assets/ImageWrapper.png'
import acmeBlack from '../assets/acme-black.png'
import kanbaBlack from '../assets/kanba-black.png'
import goldlineBlack from '../assets/goldline-black.png'
import asgardiaBlack from '../assets/asgardia-black.png'
import utosiaBlack from '../assets/utosia-black.png'
import circleBlack from '../assets/circle-black.png'
import BrandStrategy from '../assets/BrandStrategy.png'
import WebsiteDesign from '../assets/WebsiteDesign.png'
import UIUX from '../assets/UIUX.png'
import quotes from  '../assets/“.png'
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/18in.js';

const Home = () => {
  const { t } = useTranslation();
  return (
    <div>
        <div className="home-header">
  <div className="home-header-img">
    <img src={ImageWrapper} alt="" />
  </div>

  <div className="home-header-text">
  <div className="text-wrapper">
      <div className="mini-header">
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
          <button className="mini-header-btn"><Link to='/contact'>{t('Let’s Talk')}</Link></button>
        </nav>
      </div>

      <div className="home-hero-text">
        <h1 className="home-hero-h1">©{t('KAJO')}<br />{t('STUDIO')}</h1>
        <p className="home-hero-text-p">({t("Based in Prague")})</p>
        <h4 className="home-header-text-h4">
          {t("Crafting impactful brands and")} <br />
          {t("websites that drive growth and")} <br />
          {t("success")}.
        </h4> 
      </div>

      <div className="home-about-us">
        <p className="home-hero-text-p">({t("About Us")})</p>
        <h2 className="about-h2">{t("CREATIVE BRANDS")}, <br /> {t("POWERFUL WEBSITES")}</h2>
        <p className="home-about-p">
          {t("We are passionate about creating meaningful brands and dynamic websites that stand out in today’s competitive market. Our team combines strategic thinking with creative design to craft custom solutions that align with your business goals. From developing a unique brand identity to designing intuitive, responsive websites, we focus on delivering experiences that engage and convert.")} <br /><br />
          {t("With every project, we ensure that your brand’s story is told in a way that resonates with your audience, builds trust, and drives growth. Let us help you transform your brand and take your digital presence to the next level.")}
        </p>
      </div>

      <div className="home-brands">
        <p className="home-hero-text-p">({t("Companies we worked with")})</p>
        <div className="home-brand-img">
          <img src={acmeBlack} alt="acme" />
          <img src={kanbaBlack} alt="kanba" />
          <img src={goldlineBlack} alt="goldline" />
        </div>
        <div className="home-brand-img">
          <img src={asgardiaBlack} alt="asgardia" />
          <img src={utosiaBlack} alt="utosia" />
          <img src={circleBlack} alt="circle" />
        </div>
      </div>
    </div>
  </div>
</div>


<div className="homeprjs">
  <div className="home-projects">
  <div className="container">
    <div className="home-projects-head">
      <div className="home-projects-pages">
        <p className="home-hero-text-p">({t("Selected Work")})</p>
        <p className="home-hero-text-p">(01)</p>
      </div>
      <h1 className="home-pages-h1">{t("Projects")}</h1>
      <p className='home-pages-p'>{t("Explore our recent projects")} <br />
      {t("showcasing creativity, innovation,")} <br />
      {t("and impactful design solutions.")}</p>
    </div>
  </div>
  <div className="home-projects-main">
  {projects.map((project) => {
    const projectKey = project.id;
    
    return (
      <div key={projectKey} className="project-card">
        <Link 
          to={`/projects/${projectKey}`} 
          className="project-link"
          aria-label={`View ${t(`projects.${projectKey}.name`)} project`}
        >
          <img 
            src={project.img} 
            alt={t(`projects.${projectKey}.name`)} 
            className="project-img" 
            loading="lazy"
          />
        </Link>
        <div className="project-info">
          <h3>{t(`projects.${projectKey}.name`)}</h3>
          <p className="home-hero-text-p">({project.year})</p>
        </div>
      </div>
    );
  })}
</div>

</div>
</div>


        <div className="home-servises">
          <div className="container">
            <div className="home-projects-head">
            <div className="home-projects-pages">
              <p className="home-hero-text-p">({t("What we do")})</p>
              <p className="home-hero-text-p">(02)</p>
            </div>
        
            <h1 className="home-pages-h1">{t("Services")}</h1>
            <p className='home-pages-p'>
            {t("Discover our tailored services")} <br /> 
            {t("designed to elevate your brand,")} <br /> 
            {t("enhance user experience.")}
            </p>
            </div>
          </div>
        
        <div className="home-servises-Brand-Strategy-1" style={{ backgroundColor: '#181A1B' }}>
          <div className="home-servises-Brand-Strategy-img">
            <img src={BrandStrategy} alt="" />
          </div>
          <div className="container">
            <div className="home-servises-Brand-Strategy-text">
              <div className="home-servises-Brand-Strategy-tytle">
                <h1>{t("Brand")} <br /> {t("Strategy")}</h1>
              <h4 style={{ fontSize: '32px' }}>
              {t("Build a strong, cohesive brand identity to")} <br />
              {t("connect with your audience.")}
              </h4>
              </div>
              <div className="home-servises-branding-text">
                <p className="home-hero-text-p">({t("Branding Services")})</p>
              <div className='home-servises-branding'>
                <h5 className='home-servises-branding-h5'>
                {t("Brand Discovery")} <br />
                {t("Visual Identity Design")}
                </h5>
                <h5 className='home-servises-branding-h5'>
                {t("Brand Positioning")} <br />
                {t("Brand Guidelines")}
                </h5>
              </div>
              </div>
            </div>
          </div>

        </div>  

        <div className="home-servises-Brand-Strategy-1">
          <div className="container">
            <div className="home-servises-website-design-text">
            <div className="home-servises-Brand-Strategy-tytle">
              <div className="home-servises-Brand-Strategy-tytle-2">
                <h1>{t("Website")} <br /> {t("Design")}</h1>
              <h4 style={{ fontSize: '32px' }}>
              {t("Create custom, responsive websites that")} <br />
              {t("engage users and drive conversions.")}
              </h4>
              </div>
              
            </div>
              <div className="home-servises-branding-text">
                <p className="home-hero-text-p">({t("Website Services")})</p>
                <div className="home-branding">
                  <div className='home-servises-branding'>
                <h5 className='home-servises-branding-h5'>
                {t("Website Design")} <br />
                {t("Framer Development")}
                </h5>
                <h5 className='home-servises-branding-h5'>
                {t("Webflow Development")} <br />
                {t("Website Support")} 
                </h5>
              </div>
                </div>
              
              </div>
          </div>
          </div>
          <div className="home-servises-Brand-Strategy-img">
            <img src={WebsiteDesign} alt="" />
          </div>
        </div>


        <div className="home-servises-Brand-Strategy-1" style={{ backgroundColor: '#181A1B' }}>
          <div className="home-servises-Brand-Strategy-img">
            <img src={UIUX} alt="" />
          </div>
          <div className="container">
            <div className="home-servises-Brand-Strategy-text">
              <div className="home-servises-Brand-Strategy-tytle">
                <h1 className='home-hero-h1'>UI/UX <br /> {t("Design")}</h1>
              <h4 className='home-header-text-h4' style={{ fontSize: '32px' }}>
              {t("Enhance user experience through intuitive")} <br /> 
              {t("and user-centered design solutions")}.
              </h4>
              </div>
              <div className="home-servises-branding-text">
                <p className="home-hero-text-p">(UI/UX {t("Services")})</p>
              <div className='home-servises-branding'>
                <h5 className='home-servises-branding-h5'>
                {t("User Research")} <br />
                {t("Wireframing")}
                </h5>
                <h5 className='home-servises-branding-h5'>
                {t("Usability Testing")} <br />
                UI/UX {t("Audits")} 
                </h5>
              </div>
              </div>
            </div>
          </div>
          

        </div>  
        </div>

        <div className="home-reviews">
          <div className="container">
            <div className="home-projects-head">
            <div className="home-projects-pages">
              <p className="home-hero-text-p">({t("Testimonials")})</p>
              <p className="home-hero-text-p">(03)</p>
            </div>
            <h1 className="home-pages-h1">{t("What our")} <br />
            {t("clients Say")}</h1>
            <p className='home-pages-p'>{t("Hear our clients about their success")} <br /> 
            {t("stories and experiences with us")}.</p>
          </div>
          </div>
          


          <div className="testimonials-grid">
        {clients.map((client) => (
          <div key={client.name} className="testimonial-card">
            <div className="container">
              <div className="quotes">
                <img src={quotes} alt="quotes" />
              </div>
              
              <h3>{t(client.titleKey)}</h3>
              <p className='testimonial-card-p'>{t(client.textKey)}</p>
              
              <div className="testimonial-author">
                <img src={client.avatar} alt={t(client.authorKey)} />
                <div className="testimonial-author-info">
                  <p>{t(client.authorKey)}</p>
                  <p className='home-hero-text-p'>{t(client.roleKey)}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

          
        </div> 









    </div>
  )
}

export default Home