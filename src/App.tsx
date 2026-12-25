import ClimbingWall from './components/ClimbingWall'
import PortfolioSections from './components/PortfolioSections'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">Skip to portfolio content</a>
      <main>
        <ClimbingWall />
        <PortfolioSections />
      </main>
    </>
  )
}
