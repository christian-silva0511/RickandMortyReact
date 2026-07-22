import { useState } from 'react'
import './App.css'
import Card from './components/Card/Card'
import Input from './components/Input/Input'
import logoImg from './assets/logo-Rick-and-Morty.png'
import Button from './components/Button/Button'

function App() {
  const [personagem, setPersonagem] = useState({
    image: '',
    name: '',
    id: 1,
    status: '',
    gender: '',
    species: '',
  })
  const [valorInput, setValorInput] = useState("")
  const [aviso, setAviso] = useState("")

    async function adicionaPersonagem() {
    const endpoint = `https://rickandmortyapi.com/api/character/${valorInput}`

    try {
      const res = await fetch(endpoint)
      const data = await res.json()

      if( valorInput === "" || valorInput < 1 || valorInput > 826 ){
        setAviso('Digite um número válido de 1 à 826')
        return
      } else{
        setAviso("")
      }

      setPersonagem({
        image: data.image,
        name: data.name,
        id: data.id,
        status: data.status,
        gender: data.gender,
        species: data.species,
      })
      console.log(data)
    } catch (error) {
      setAviso('Personagem não encontrado.')    
    }
  }

  return (
    <>
    <div className="container">
      <header>
        <div className="logo">
          <img src={logoImg} alt='Rick and Morty' />
        </div>
        <div>
          <h2>Busque por um personagem</h2>
        </div>
        <div className="busca">
          <Input 
            type='number'
            placeholder='Digite um número'
            onChange={(e) => setValorInput(e.target.value)}
          />
          <Button label="Buscar" onClick={adicionaPersonagem} />
        </div>
        <div className="aviso">{aviso}</div>
      </header>
      <section id='resultado'>
        {personagem.name && ( // Se personagem.name tiver algum conteúdo, ele é considerado "true". Então é mostrado o Card
          <Card 
            image={personagem.image} 
            name={personagem.name} 
            status={personagem.status} 
            species={personagem.species} 
            gender={personagem.gender} 
            identificator={personagem.id} 
          />
        )}
      </section>
    </div>
    
    </>
  )
}

export default App
