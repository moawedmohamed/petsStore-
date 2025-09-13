import { useQuery } from '@tanstack/react-query';

const fetchPet = async ({ queryKey }) => {
  const [, id] = queryKey;
  console.log(queryKey);
  const res = await fetch(`http://pets-v2.dev-apis.com/pets/?id=${id}`);
  const json = await res.json();
  console.log(json);
  return json;
};
const usePet = (petId) => {
  return useQuery({
    queryKey: ['pet', petId],
    queryFn: fetchPet,
    enabled: !!petId,
  });
};

export default usePet;
