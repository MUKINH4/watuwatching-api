import { IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMediaDto {
    @IsBoolean()
    @IsOptional()
    isWatched?: boolean;

    @IsString({ message: 'O título deve ser uma string válida' })
    @IsNotEmpty({ message: 'O título é obrigatório' })
    title: string;

    @IsString({ message: 'A descrição deve ser uma string válida' })
    @IsNotEmpty({ message: 'A descrição é obrigatória' })
    description: string;

    @IsString({ message: 'A URL deve ser uma string válida' })
    @IsOptional()
    url?: string;

    @IsString({ message: 'O tipo deve ser uma string válida' })
    @IsNotEmpty({ message: 'O tipo é obrigatório' })
    @IsEnum(['movie', 'series'], { message: 'O tipo deve ser "movie" ou "series"' })
    type: 'movie' | 'series';
}
