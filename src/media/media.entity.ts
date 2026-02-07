import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Media {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({nullable: false, default: false})
    isWatched: boolean;

    @Column( {nullable: false} )
    title: string;

    @Column( {nullable: false} )
    description: string;

    @Column({ nullable: true })
    url?: string;

    @Column({ enum: ['movie', 'series'], nullable: false })
    type: 'movie' | 'series';
}