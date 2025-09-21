import axios from 'axios';
import { QueryFunction, useQuery } from '@tanstack/react-query';
import { SearchApiResponse, SearchParamsType } from '../types';

const fetchPets: QueryFunction<SearchApiResponse, ['search-pets', SearchParamsType]> = async ({ queryKey }) => {
  const [, { animal = '', location = '', breed = '' }] = queryKey;
  console.log(queryKey);

  const res = await axios.get(
    `http://pets-v2.dev-apis.com/pets?animal=${animal}&location=${location}&breed=${breed}`
  );
  return res.data.pets;
};
const useBreedsSearch = (searchParams: SearchParamsType) => {
  return useQuery({
    queryKey: ['search-pets', searchParams],
    queryFn: fetchPets,
    enabled:
      !!searchParams.animal || !!searchParams.location || !!searchParams.breed,
  });
};

export default useBreedsSearch;
