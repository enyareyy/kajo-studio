import React, { useState, useEffect } from 'react'
import './Services.css'
import './Services.media.css'
import Header from '../components/Header/Header'
import Brand1 from '../assets/brand1.png'
import Brand2 from '../assets/brand2.png'
import Website1 from '../assets/websiteDesing1.png'
import Website2 from '../assets/websiteDesing2.png'
import uiUx1 from '../assets/ui-ux1.png'
import uiUx2 from '../assets/ui-ux2.png'
import clientSays from '../assets/clientSays.png'
import clientsLeft from '../assets/clientsLeft.png'
import clientsRigh from '../assets/clientsRight.png'
import quotes from '../assets/“.png'
import { useTranslation } from 'react-i18next'
import process from '../processData/processData'

const Services = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    try {
      const testimonialData = t('testimonials', { returnObjects: true });
      
      // Если данные уже массив - используем как есть
      if (Array.isArray(testimonialData)) {
        setTestimonials(testimonialData);
      } 
      // Если это объект, преобразуем в массив
      else if (typeof testimonialData === 'object' && testimonialData !== null) {
        setTestimonials(Object.values(testimonialData));
      }
      // Если это строка, пытаемся распарсить
      else if (typeof testimonialData === 'string') {
        const parsed = JSON.parse(testimonialData);
        setTestimonials(Array.isArray(parsed) ? parsed : []);
      }
      // В остальных случаях - пустой массив
      else {
        setTestimonials([]);
      }
    } catch (error) {
      console.error('Error loading testimonials:', error);
      setTestimonials([]);
    }
  }, [t]);

  const handleNext = () => {
    if (testimonials.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }
  };

  const handlePrev = () => {
    if (testimonials.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  if (testimonials.length === 0) {
    return <div className="loading-testimonials">Loading testimonials...</div>;
  }

  const currentTestimonial = testimonials[currentIndex];


  return (
    <div className='Services'>
        <Header/>

        <div className="services-head-tree-block">
        <div className="Services-Head">
          <div className="container">
            <h1 className="home-pages-h1">{t("Services")}</h1>
            <p className='home-pages-p'>
            {t("Discover our tailored services")} <br /> 
            {t("designed to elevate your brand,")} <br /> 
            {t("enhance user experience.")}
            </p>
          </div>
          <div className="servises-tree-block">
            <div className="services-brand-strategy">
              <div className="brand-strategy-block-1">
                <div className="brand-strategy-block-1-img">
                  <img src={Brand1} alt="" />
                  </div>
                  <div className="container">
                    <h1 className='brand-strategy-block-1-h1'>{t("BRAND")} <br />
                    {t("STRATEGY")}</h1>
                  </div>
              </div>
              <div className="brand-strategy-block-2">
              <div className="brand-strategy-block-2-img">
                  <img src={Brand2} alt="" />
              </div> 
              <div className="container">
                <div className="brand-strategy-block-2-text">
                <h2 className='brand-strategy-block-2-h2'>{t("We create compelling brand identities that")} <br />
                  {t("resonate with your audience, helping you")} <br />
                  {t("establish a strong presence and foster")} <br /> 
                  {t("meaningful connections.")}</h2>
                  <br />
                  <div className="brand-strategy-block-2-text-main">
                    <p className='brand-strategy-block-2-text-h2'>{t("Brand Discovery & Research")}</p>
                    <br />
                    <p className="home-about-p">{t("In-depth brand discovery and research help us understand your business, target audience, and market landscape. We conduct comprehensive analyses, including competitor reviews and audience surveys, to uncover valuable insights that inform your brand strategy. This foundational work ensures our creative solutions align perfectly with your business goals and vision.")}</p>
                    <br />
                    <div className="line"></div>
                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Logo & Visual Identity Design")}</p>
                    <br />
                    <p className="home-about-p"> {t("Our logo and visual identity design services focus on creating memorable and impactful brand elements. We craft unique logos that encapsulate your brand's essence, complemented by a cohesive visual identity, including color palettes, typography, and graphics. This helps establish brand recognition and creates a strong, lasting impression on your audience.")}</p>
                    <br />
                    <div className="line"></div>

                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Brand Messaging & Positioning")}</p>
                    <br />
                    <p className="home-about-p">{t("We develop compelling brand messaging and positioning strategies that resonate with your target audience. By identifying your unique value proposition and crafting a consistent tone of voice, we ensure your message communicates authenticity and connects emotionally with your customers. This clarity helps differentiate your brand in a competitive marketplace.")}</p>
                    <br />
                    <div className="line"></div>
                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Brand Guidelines Creation")}</p>
                    <br />
                    <p className="home-about-p">{t("Brand guidelines serve as a comprehensive resource for maintaining consistency in your brand’s presentation. We create detailed guidelines that outline the proper use of your logo, typography, colors, imagery, and messaging. This ensures that everyone involved in your brand's communication adheres to the same standards, reinforcing brand recognition.")}</p>
                    <br />
                  </div>
              </div>
              </div>
              </div>
            </div>
            <div className="services-brand-strategy">
              <div className="brand-strategy-block-1">
                <div className="brand-strategy-block-1-img">
                  <img src={Website1} alt="" />
                  </div>
                  <div className="container">
                    <h1 className='brand-strategy-block-1-h1'>{t("WEBSITE")} <br />
                    {t("DESIGN")} </h1>
                  </div>
              </div>
              <div className="brand-strategy-block-2">
              <div className="brand-strategy-block-2-img">
                  <img src={Website2} alt="" />
              </div> 
              <div className="container">
                <div className="brand-strategy-block-2-text">
                <h2 className='brand-strategy-block-2-h2'>
                {t("Our website design services focus on")} <br />
                {t("crafting visually stunning, user-friendly")} <br /> 
                {t("sites that effectively communicate your")} <br /> 
                {t("brand and drive engagement.")}
                  </h2>
                  <br />
                  <div className="brand-strategy-block-2-text-main">
                    <p className='brand-strategy-block-2-text-h2'>{t("Custom Website Design")}</p>
                    <br />
                    <p className="home-about-p">{t("Our custom website design service focuses on crafting unique, visually appealing websites tailored to your brand identity. We prioritize user experience, ensuring intuitive navigation and seamless functionality. Each design reflects your business goals and resonates with your target audience, driving engagement and conversions effectively.")}</p>
                    <br />
                    <div className="line"></div>
                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Framer Development")}</p>
                    <br />
                    <p className="home-about-p"> {t("Framer development combines design and code to create interactive and dynamic web experiences. Utilizing Framer's powerful tools, we build responsive layouts that enhance user engagement and storytelling. Our approach ensures your website is not only visually stunning but also optimized for performance, providing a smooth experience across all devices.")}</p>
                    <br />
                    <div className="line"></div>

                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Webflow Development")}</p>
                    <br />
                    <p className="home-about-p">{t("Our Webflow development service empowers you to manage your website effortlessly. We create custom, responsive sites using Webflow’s intuitive platform, allowing for seamless content updates without technical expertise. With a focus on aesthetics and functionality, we deliver websites that captivate users and meet your business objectives.")}</p>
                    <br />
                    <div className="line"></div>
                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Website Maintenance & Support")}</p>
                    <br />
                    <p className="home-about-p">{t("We provide comprehensive website maintenance and support services to ensure your site remains secure, up-to-date, and fully functional. Our proactive approach includes regular backups, software updates, and performance monitoring. This allows you to focus on your core business while we handle the technical aspects of your online presence.")}</p>
                    <br />
                  </div>
              </div>
              </div>
              </div>
            </div>
            <div className="services-brand-strategy">
              <div className="brand-strategy-block-1">
                <div className="brand-strategy-block-1-img">
                  <img src={uiUx1} alt="" />
                  </div>
                  <div className="container">
                    <h1 className='brand-strategy-block-1-h1'>UI/UX <br />
                    {t("DESIGN")} </h1>     
                  </div>
              </div>
              <div className="brand-strategy-block-2">
              <div className="brand-strategy-block-2-img">
                  <img src={uiUx2} alt="" />
              </div> 
              <div className="container">
                <div className="brand-strategy-block-2-text">
                <h2 className='brand-strategy-block-2-h2'>
                {t("We enhance user experiences through")} <br />
                {t("intuitive UI/UX design, ensuring seamless")} <br />
                {t("interactions that delight users and meet")} <br />
                {t("your business objectives")}.
                  </h2>
                  <br />
                  <div className="brand-strategy-block-2-text-main">
                    <p className='brand-strategy-block-2-text-h2'>{t("User Research & Personas Development")}</p>
                    <br />
                    <p className="home-about-p">{t("Our user research and personas development service involves understanding your target audience through interviews, surveys, and analysis. We create detailed user personas that represent your customers, allowing us to tailor design strategies and improve user experience. This foundational work ensures your solutions are aligned with real user needs and behaviors.")}</p>
                    <br />
                    <div className="line"></div>
                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Wireframing & Prototyping")}</p>
                    <br />
                    <p className="home-about-p"> {t("We specialize in wireframing and prototyping to visualize your website or application before development. By creating low-fidelity wireframes and interactive prototypes, we map out user flows and layouts. This process allows for early feedback and adjustments, ensuring the final design is intuitive and user-friendly, ultimately enhancing the user experience.")}</p>
                    <br />
                    <div className="line"></div>

                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("Usability Testing & Analysis")}</p>
                    <br />
                    <p className="home-about-p">{t("Our usability testing and analysis services evaluate how real users interact with your product. We conduct tests to identify pain points and areas for improvement, gathering valuable insights into user behavior. This data-driven approach enables us to refine your design, ensuring a seamless and enjoyable user experience.")}</p>
                    <br />
                    <div className="line"></div>
                    <br />
                    <p className='brand-strategy-block-2-text-h2'>{t("UI/UX Audits & Redesigns")}</p>
                    <br />
                    <p className="home-about-p">{t("We offer comprehensive UI/UX audits and redesigns to assess your existing product's effectiveness. By analyzing user feedback, design consistency, and usability, we identify areas for improvement. Our redesign process revitalizes your digital experience, ensuring it aligns with user needs, enhances satisfaction, and drives engagement and conversions.")}</p>
                    <br />
                  </div>
              </div>
              </div>
              </div>
            </div>
            </div>
            </div>
        </div>

        <div className="container">
        <div className="home-projects-head">
      <div className="home-projects-pages">
        <p className="home-hero-text-p">({t("Testimonials")})</p>
        <p className="home-hero-text-p">(01)</p>
      </div>
      <h1 className="home-pages-h1" style={{ fontSize:'180px' }}>{t("What our")} <br />
      {t("clients Say")}</h1>
      <p className='home-pages-p'>{t("See what our satisfied clients say")} <br />
      {t("about working with us")}.</p>
    </div>
    </div>



    <div className="servicesClients">
      <div className="servicesClients-img" style={{ 
        backgroundImage: `url(${clientSays})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '50%',
        height: '100vh',
        position: 'relative'
      }}>
        <img 
          src={clientsLeft} 
          alt={t('Previous')} 
          className="arrow arrow-left"
          onClick={handlePrev} 
        />
        <img 
          src={clientsRigh} 
          alt={t('Next')} 
          className="arrow arrow-right"
          onClick={handleNext} 
        />
      </div>

      <div className="servicesClients-text">
        <div className="testimonial-block-fade">
          <div className="container">
            <div className="quotes">
              <img src={quotes} alt="quotes" />
            </div>
            <div className="testimonial-block-fade-main">
              <p className='home-hero-text-p'>{currentTestimonial.role}</p>
              <h3>{currentTestimonial.title}</h3>
              <br />
              <p className='testimonial-card-p'>{currentTestimonial.text}</p>
              <p className="testimonial-author">{currentTestimonial.author}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

      <div className="container">
        <div className="home-projects-head">
      <div className="home-projects-pages">
        <p className="home-hero-text-p">({t("How we work")})</p>
        <p className="home-hero-text-p">(02)</p>
      </div>
      <h1 className="home-pages-h1">{t("Process")} </h1>
      <p className='home-pages-p'>{t("Our proven process ensures")} <br /> 
      {t("successful outcomes and client")} <br />
      {t("atisfaction every time.")}</p>
    </div>
    </div>
    <div className="process-blocks">
      {process.map((item) => (
        <div key={item.id} className="process-block">
          <div className="process-block-img">
            <img src={item.img} alt={t(item.nameKey)} />
          </div>
          <div className="process-blocks-text"> 
            <div className="container">
              <div className="process-block-text">
                <h1 className='brand-strategy-block-1-h1'>{t(item.numberKey)}</h1>
                <div className="process-block-text-2">
                  <p className="home-hero-text-p">{t(item.stepKey)}</p>
                  <h2>{t(item.nameKey)}</h2>
                  <br />
                  <div className="process-block-text-p">
                    <p className='testimonial-card-p'>{t(item.info1Key)}</p>
                    <p className='testimonial-card-p'>{t(item.info2Key)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>

    </div>
  )
}

export default Services