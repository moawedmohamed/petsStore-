export type Animals = 'bird' | 'cat' | 'dog' | 'rabbit' | 'reptile'
export interface Pet {
    id: number,
    name: string
    breed: string
    description: string
    animal: string
    city: string
    state: string
    images: string[]
}
export interface SearchApiResponse {
    numberOfResults: number;
    startIndex: number;
    endIndex: number;
    hasNext: boolean;
    pets: Pet[];

}
export interface SearchParamsType {
    location: string,
    animal: Animals
    breed: string
}
export interface TopLevel {
    animal: string;
    breeds: string[];
}
export interface BreedsApiResponse {
    animal: Animals;
    breeds: string[];
}
