import { QueryFunction, useQuery } from '@tanstack/react-query';
import { SearchApiResponse } from '../types';

const fetchPet: QueryFunction<SearchApiResponse, ['pet', number]> = async ({ queryKey }) => {
  const [, id] = queryKey;
  console.log(queryKey);
  const res = await fetch(`http://pets-v2.dev-apis.com/pets/?id=${id}`);
  const json = await res.json();
  console.log(json);
  return json;
};
const usePet = (petId: number) => {
  return useQuery({
    queryKey: ['pet', petId],
    queryFn: fetchPet,
    enabled: !!petId,
  });
};

export default usePet;
