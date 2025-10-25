import Header from './components/Header/header'
import Navigation from './components/Navigation/Navigation'
import Title from './components/Title/Title'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import Section3 from './components/Section3/Section3'
import Section4 from './components/Section4/Section4'
import Table from './components/Table/Table'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {

  return (
    <>
    <div className="main_Container">
    <Header/>
    <Navigation/>
    <Title/>
    <Section1/>
    <Section2/>
    <Section3/>
    <Section4/>
    <Table/>
    <Footer/>
    </div>
    
    </>
  )
}

export default App
