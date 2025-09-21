import { QueryFunction, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Animals, BreedsApiResponse } from '../types';

const fetchBreedList: QueryFunction<BreedsApiResponse, ['breed', Animals]> = async ({ queryKey }) => {
  const [, animal] = queryKey;

  if (!animal) return [];
  const res = await axios.get(
    `http://pets-v2.dev-apis.com/breeds/?animal=${animal}`
  );


  return res.data;
};

const useBreadList = (animal: Animals) => {
  return useQuery({
    queryKey: ['breed', animal],
    queryFn: fetchBreedList,
  });
};
export default useBreadList;
