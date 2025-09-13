// eslint-disable-next-line import/named
import { Link } from 'react-router-dom';
import Pet from './Pet';

const Result = ({ pets }) => {
  console.log(pets);
  
  return (
    <div className="search">
      {!pets.length ? (
        <h1>no Pets found</h1>
      ) : (
        pets.map((pet) => (
          <Link to={`/details/${pet.id}`} key={pet.id}>
            <Pet
              animal={pet.animal}
              breed={pet.breed}
              name={pet.name}
              images={pet.images}
              location={`${pet.state}-${pet.city}`}
            />
          </Link>
        ))
      )}
    </div>
  );
};

export default Result;
