import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Media } from "./media.entity";
import { Repository } from "typeorm";

@Injectable()
export class MediaService {
    constructor(
        @InjectRepository(Media)
        private mediaRepository: Repository<Media>
    ) {}

    async createMedia(data: Partial<Media>): Promise<Media> {
        const media = this.mediaRepository.create(data);
        return this.mediaRepository.save(media);
    }

    findAll(): Promise<Media[]> {
        return this.mediaRepository.find();
    }

    findById(id: string): Promise<Media | null> {
        return this.mediaRepository.findOneBy({ id });
    }

    async remove(id: string): Promise<void> {
        await this.mediaRepository.delete(id);
    }

    updateMedia(media: Media): Promise<Media> {
        return this.mediaRepository.save(media);
    }

    findAllNotWatched(): Promise<Media[]> {
        return this.mediaRepository.createQueryBuilder("media")
        .where("media.isWatched = :isWatched", { isWatched: false })
        .getMany();
    }
}