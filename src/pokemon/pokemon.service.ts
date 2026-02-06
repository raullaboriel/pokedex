import { Injectable, NotFoundException, UseFilters } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';
import { isMongoId } from 'class-validator';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>
  ) { }

  async create(createPokemonDto: CreatePokemonDto) {
    createPokemonDto.name = createPokemonDto.name.toLowerCase();
    const pokemon = await this.pokemonModel.create(createPokemonDto);
    return pokemon;
  }

  findAll() {
    return `This action returns all pokemon`;
  }

  async findOne(id: string) {
    let pokemon: Pokemon | null;

    if (!isNaN(+id)) {
      pokemon = await this.pokemonModel.findOne({
        no: +id
      });
    } else if (isMongoId(id)) {
      pokemon = await this.pokemonModel.findById(id);
    } else {
      pokemon = await this.pokemonModel.findOne({
        name: id.toLocaleLowerCase().trim()
      })
    }

    if (!pokemon) throw new NotFoundException(`Pokemon with name, no or id ${id} not found`);

    return pokemon;
  }

  async update(id: string, updatePokemonDto: UpdatePokemonDto) {
    const pokemon = await this.findOne(id);

    await pokemon.updateOne({
      ...updatePokemonDto,
      name: updatePokemonDto.name?.toLowerCase()
    });

    return {
      ...pokemon.toJSON(),
      ...updatePokemonDto
    }
  }

  async remove(id: string) {
    const { deletedCount } = await this.pokemonModel.deleteOne({ _id: id });
    if (deletedCount === 0) throw new NotFoundException(`Pokemon with id ${id} not found`);

    return `Pokemon with id ${id} deleted`;
  }
}
