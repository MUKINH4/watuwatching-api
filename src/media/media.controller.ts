import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from "@nestjs/common";
import { MediaService } from "./media.service";
import { Media } from "./media.entity";
import { CreateMediaDto } from "./dto/create-media.dto";

@Controller('media')
export class MediaController {

    constructor(
        private mediaService: MediaService   
    ) { }

    @Get()
    getMedia(): Promise<Media[]> {
        return this.mediaService.findAll();
    }

    @Get('not-watched')
    getNotWatchedMedia(): Promise<Media[]> {
        return this.mediaService.findAllNotWatched();
    }

    @Post()
    createMedia(@Body() createMediaDto: CreateMediaDto): Promise<Media> {
        return this.mediaService.createMedia(createMediaDto);
    }

    @Delete(':id')
    async deleteMedia(@Param('id') id: string): Promise<{ message: string }> {
        const media = await this.mediaService.findById(id);
        if (!media) {
            throw new HttpException('Media not found', HttpStatus.NOT_FOUND);
        }
        await this.mediaService.remove(id);
        return { message: 'Media deleted successfully' };
    }

    @Put(':id/toggle-watched')
    async toggleWatchedStatus(@Param('id') id: string): Promise<Media> {
        const media = await this.mediaService.findById(id);
        if (!media) {
            throw new HttpException('Media not found', HttpStatus.NOT_FOUND);
        }
        media.isWatched = !media.isWatched;
        return this.mediaService.updateMedia(media);
    }
}
