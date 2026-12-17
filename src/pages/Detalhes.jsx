import { use, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Button from '../components/Button/Button'
import { useNavigate } from 'react-router-dom'

function Detalhes() {
  const { id } = useParams()
  const [personagem, setPersonagem] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()

    async function buscaPersonagem() {
      setCarregando(true)
      setErro('')

      try {
        const resposta = await fetch(
          `https://rickandmortyapi.com/api/character/${id}`,
          { signal: controller.signal }
        )

        if (!resposta.ok) {
          throw new Error('Personagem não encontrado.')
        }

        const dados = await resposta.json()
        setPersonagem(dados)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setErro('Não foi possível carregar os detalhes do personagem.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false)
        }
      }
    }

    buscaPersonagem()

    return () => controller.abort()
  }, [id])

  if (carregando) {
    return <main className="container">Carregando detalhes...</main>
  }

  if (erro) {
    return <main className="container">{erro}</main>
  }

  return (
    <main className="container">
      <section className="detalhes-personagem">
        <img src={personagem.image} alt={personagem.name} />
        <div>
          <h1>{personagem.name}</h1>
          <p>Status: {personagem.status}</p>
          <p>Espécie: {personagem.species}</p>
          <p>Tipo: {personagem.type || 'Não informado'}</p>
          <p>Gênero: {personagem.gender}</p>
          <p>Origem: {personagem.origin.name}</p>
          <p>Localização: {personagem.location.name}</p>
          <p>Quantidade de episódios: {personagem.episode.length}</p>
        </div>
        <Button
            label="Voltar"
            onClick={() => navigate(`/`)}
          />
      </section>
    </main>
  )
}

export default Detalhes
