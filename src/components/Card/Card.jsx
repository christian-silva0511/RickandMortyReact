import './Card.css';

function Card({image, name, status, species, gender, identificator, ...props}){

    return (
    <div className='card'>
      <div className='imagem'>
        <img src={image} alt={name} />
      </div>
      <div className='infos'>
        <h1 className='name'>{name}</h1>
        <div>
          <span>Status: </span>
          <span className='status item'>{status}</span>
        </div>
        <div>
          <span>Espécie: </span>
          <span className='specie item'>{species}</span>
        </div>
        <div>
          <span>Gênero: </span>
          <span className='gender item'>{gender}</span>
        </div>
        <div>
          <span>Número: </span>
          <span className='id item'>{identificator}</span>
        </div>
      </div>
    </div>
    )
}

export default Card