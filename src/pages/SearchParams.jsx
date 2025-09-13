import { useContext, useState } from 'react';
import useBreedList from '../hooks/useBreedList';
import Result from '../components/Result';
import useBreedsSearch from '../hooks/useBreedsSearch';
import AdoptedPetContext from '../context/AdoptedPetContext';
const SearchParams = () => {
  const ANIMALS = ['bird', 'cat', 'dog', 'rabbit'];
  const [SearchParams, setSearchParams] = useState({
    location: '',
    animal: '',
    breed: '',
  });
  const { location, animal, breed } = SearchParams;
  const breedsQuery = useBreedList(animal);
  const breeds = breedsQuery.data?.breeds ?? [];
  const petsQuey = useBreedsSearch({ animal, location, breed });
  const pets = petsQuey.data ?? [];
  const [adoptedPet] = useContext(AdoptedPetContext);
  console.log(petsQuey);

  // *handlers
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const location = formData.get('location');
    const animal = formData.get('animal');
    const breed = formData.get('breed');
    setSearchParams({ location, animal, breed });
  };
  return (
    <div className="search-params">
      <form onSubmit={(e) => handleSubmit(e)}>
        {adoptedPet && (
          <div className="pet image-container">
            <img src={adoptedPet.images[0]} alt={adoptedPet.name} />
          </div>
        )}
        <label htmlFor="location">
          location
          <input id="location" name="location" placeholder="location" />
        </label>
        <label htmlFor="animal">
          Animal
          <select
            id="animal"
            name="animal"
            value={animal}
            onChange={(e) => {
              setSearchParams({
                ...setSearchParams,
                animal: e.target.value,
                breed: '',
              });
            }}
          >
            <option />
            {ANIMALS.map((animal) => {
              return (
                <option key={animal} value={animal}>
                  {animal}
                </option>
              );
            })}
          </select>
        </label>
        <label htmlFor="breed">
          Breed
          <select disabled={!breeds.length} id="breed" name="breed">
            <option />
            {breeds.map((breed) => {
              return (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              );
            })}
          </select>
        </label>
        <button type="submit">submit</button>
      </form>
      <Result pets={pets} />
    </div>
  );
};

export default SearchParams;
