import React from 'react'
import './Projects.css'
import './Projects.media.css'
import Header from '../components/Header/Header'
import projects from '../projectsData/ProjectsData'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Projects = () => {
  const { t } = useTranslation()

  return (
    <div className='Projects'>
      <Header/>
      
      <div style={{color:'white'}} className="container">  
        <h1 className="home-pages-h1">{t('Projects')}</h1>
        <p className='home-pages-p'>
          {t('View our work, reflecting unique')} <br /> 
          {t('solutions for diverse client needs')}.
        </p>
        <br />
      </div>

      <div className="projects-block">
        {projects.map((project) => (
          <Link to={`/projects/${project.id}`} key={project.id}>
            <div className="projects-img">
              <img 
                src={project.imgBig} 
                alt={t(`projects.${project.id}.name`)} 
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Projects