// eslint-disable-next-line import/named
import { Link } from 'react-router-dom';
import Pet from './Pet';
import { Pet as PetType } from '../types';
type props = {
  pets: PetType[];
};
const Result = ({ pets }: props) => {
  console.log(pets);

  return (
    <div className="search">
      {!pets.length ? (
        <h1>no Pets found</h1>
      ) : (
        pets.map((pet) => (
          <Link to={`/details/${pet.id}`} key={pet.id}>
            <Pet
              id={pet.id}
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
