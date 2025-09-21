import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
    Animals,
    BreedsApiResponse,
    SearchApiResponse,
    SearchParamsType,
} from '../types';

export const petApi = createApi({
    reducerPath: 'petApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://pets-v2.dev-apis.com' }),
    endpoints: (builder) => ({
        getPet: builder.query<SearchApiResponse, number>({
            query: (id) => ({ url: 'pets', params: { id } }),
        }),
        getBreedList: builder.query<BreedsApiResponse, Animals>({
            query: (animal) => ({ url: 'breeds', params: { animal } }),
        }),
        getBreedSearch: builder.query<SearchApiResponse, SearchParamsType>({
            query: ({ location = '', animal = '', breed = '' }) => ({
                url: 'pets',
                params: { location, animal, breed },
            }),
        }),
    }),
});

export const { useGetPetQuery, useGetBreedListQuery, useGetBreedSearchQuery } =
    petApi;
