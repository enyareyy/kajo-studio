import React from 'react';
import './ProjectSingle.css';
import './ProjectSingle.media.css';
import Header from '../components/Header/Header';
import projects from '../projectsData/ProjectsData';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ProjectSingle = () => {
  const { t } = useTranslation();
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return <div style={{ color: 'white' }}>{t('Project not found')}</div>;
  }

  // Получаем ключ проекта для переводов
  const projectKey = project.id || project.name.toLowerCase();

  return (
    <div className='ProjectSingle'>
      <Header />
      <div style={{ color: 'white' }} className="container">
        <div className="project-head1">
          <h1 className="home-pages-h1">{t(`projects.${projectKey}.name`)}</h1>
          <p id='project-info1' className='home-pages-p'>
            {t(`projects.${projectKey}.info1`)}
          </p>
          <br />
        </div>
        <div className="project-head2">
          <div className="project-head-infos">
            <p className="project-head-p">({t('Client')})</p>
            <h4 className='project-head-h4'>{t(`projects.${projectKey}.client`)}</h4>
          </div>
          <div className="project-head-infos">
            <p className="project-head-p">({t('Year')})</p>
            <h4 className='project-head-h4'>{project.year}</h4>
          </div>
          <div className="project-head-infos">
            <p className="project-head-p">({t('Services')})</p>
            <h4 className='project-head-h4'>{t(`projects.${projectKey}.services`)}</h4>
          </div>
        </div>
      </div>
      
      <div className="Studio-Head-Img">
        <img src={project.imgBig} alt={t(`projects.${projectKey}.name`)} />
      </div>

      <div className="services-brand-strategy">
        <div className="brand-strategy-block-1">
          <div className="container">
            <h1 className='brand-strategy-block-1-h1'>
              {t('DYNAMIC')} <br /> {t('WEBSITE')}
            </h1>
          </div>
        </div>
        <div className="project-info-block-2">
          <div className="container">
            <div className="brand-strategy-block-2-text">
              <h2 style={{color:'white'}} className='brand-strategy-block-2-h2'>
                {t(`projects.${projectKey}.info2`)}
              </h2>
              <br />
              <p className="home-about-p">
                {t(`projects.${projectKey}.info3`)} 
              </p>
              <br />
              <p className="home-about-p">
                {t(`projects.${projectKey}.info4`)} 
              </p>
              <br />
              <p className="home-about-p">
                {t(`projects.${projectKey}.info5`)} 
              </p>
              <br />
            </div>
          </div>
        </div>
      </div>

      <div className="project-img-block">
        <div className="project-img-two">
          <img src={project.img} alt={t(`projects.${projectKey}.name`)} />
          <img src={project.img1} alt={t(`projects.${projectKey}.name`)} />
        </div>

        <div style={{marginTop:'10px'}} className="Studio-Head-Img">
          <img src={project.imgFull} alt={t(`projects.${projectKey}.name`)} />
        </div>

        <div className="project-img-two">
          <img src={project.img2} alt={t(`projects.${projectKey}.name`)} />
          <img src={project.img3} alt={t(`projects.${projectKey}.name`)} />
        </div>
      </div>
    </div>
  );
};

export default ProjectSingle;