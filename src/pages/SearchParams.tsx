import { useContext, useState } from 'react';
import useBreedList from '../hooks/useBreedList';
import Result from '../components/Result';
import useBreedsSearch from '../hooks/useBreedsSearch';
import AdoptedPetContext from '../context/AdoptedPetContext';
import { Animals, Pet, SearchParamsType } from '../types';
import { useDispatch, useSelector } from 'react-redux';
import { searchAllPets } from '../feature/search-pets/searchPetSlice';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { useGetBreedListQuery, useGetBreedSearchQuery } from '../services/pet';
const SearchParams = () => {
  const ANIMALS = ['bird', 'cat', 'dog', 'rabbit', 'reptile'];

  const dispatch = useAppDispatch();
  const selector = useAppSelector((state) => state.searchPetsParams.value);
  console.log('dispatch', dispatch);
  console.log('selector', selector);
  const breedsQuery = useGetBreedListQuery(selector.animal, {
    skip: !selector.animal, 
  });
  const breeds = breedsQuery.data?.breeds ?? [];
  const petsQuey = useGetBreedSearchQuery(selector);
  console.log(petsQuey);

  const pets = petsQuey.data?.pets ?? [];
  const [adoptedPet] = useContext(AdoptedPetContext);
  console.log(petsQuey);

  // *handlers
  const handleSubmit = (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const location = formData.get('location');
    const animal = formData.get('animal');
    const breed = formData.get('breed');
    // setSearchParams({ location, animal, breed } as SearchParamsType);
    dispatch(searchAllPets({ location, animal, breed } as SearchParamsType));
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
          <input
            id="location"
            name="location"
            placeholder="location"
            defaultValue={selector.location}
          />
        </label>
        <label htmlFor="animal">
          Animal
          <select
            id="animal"
            name="animal"
            defaultValue={selector.animal}
            onChange={(e) => {
              dispatch(
                searchAllPets({
                  ...selector,
                  animal: e.target.value as Animals,
                  breed: '',
                })
              );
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
          <select
            disabled={!breeds.length}
            id="breed"
            name="breed"
            defaultValue={selector.breed}
          >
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
      {petsQuey.isError && <span>{(petsQuey.error as Error).message}</span>}
      {petsQuey.data && <Result pets={pets as Pet[]} />}
    </div>
  );
};

export default SearchParams;
