import { useSmoothScroll } from '../hooks/useSmoothScroll'
import Footer from '../components/Footer'
import Preloader from '../components/Preloader'
import PNav from './PNav'
import PHero from './PHero'
import PAbout from './PAbout'
import PExperience from './PExperience'
import PProjects from './PProjects'
import PStack from './PStack'
import PEducation from './PEducation'
import PContact from './PContact'

// Página /portfolio: voltada a recrutadores e líderes técnicos. Mesmo pré-loader da home, sem serviços nem formulário.
export default function Portfolio() {
  useSmoothScroll()

  return (
    <>
      <Preloader />
      <a className="skip" href="#main">Pular para o conteúdo</a>
      <PNav />
      <main id="main">
        <PHero />
        <PAbout />
        <PExperience />
        <PProjects />
        <PStack />
        <PEducation />
        <PContact />
      </main>
      <Footer />
    </>
  )
}
