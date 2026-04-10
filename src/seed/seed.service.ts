import { Injectable } from '@nestjs/common';
import { PokeAPIResponse } from './interfaces';
import { PokemonService } from 'src/pokemon/pokemon.service';
import { AxiosAdapter } from 'src/common/adapters/axios.adapter';

@Injectable()
export class SeedService {
  constructor(
    private readonly pokemonService: PokemonService,
    private readonly http: AxiosAdapter
  ) { }

  async run() {
    const data = await this.http.get<PokeAPIResponse>('https://pokeapi.co/api/v2/pokemon?limit=650');

    const pokemonsDto = data.results.map(({ url, ...rest }) => ({
      ...rest,
      no: +url.split('/')[url.split('/').length - 2]
    }));

    return this.pokemonService.createMany(pokemonsDto);
  }
}
