import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

const fetchPets = async ({ queryKey }) => {
  const [, { animal = '', location = '', breed = '' }] = queryKey;
  console.log(queryKey);

  const res = await axios.get(
    `http://pets-v2.dev-apis.com/pets?animal=${animal}&location=${location}&breed=${breed}`
  );
  return res.data.pets;
};
const useBreedsSearch = (searchParams) => {
  return useQuery({
    queryKey: ['pets', searchParams],
    queryFn: fetchPets,
    enabled:
      !!searchParams.animal || !!searchParams.location || !!searchParams.breed,
  });
};

export default useBreedsSearch;
