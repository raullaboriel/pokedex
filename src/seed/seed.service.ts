import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { PokeAPIResponse } from './interfaces';

@Injectable()
export class SeedService {
  private readonly axios: AxiosInstance = axios;

  async run() {
    const { data } = await this.axios.get<PokeAPIResponse>('https://pokeapi.co/api/v2/pokemon?limit=10');
    return data.results.map(({ url, ...rest }) => ({
      ...rest,
      no: +url.split('/')[url.split('/').length - 2]
    }));
  }
}
