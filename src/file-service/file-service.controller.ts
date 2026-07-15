import { Controller, Delete, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import {FileInterceptor} from "@nestjs/platform-express"
import { FileServiceService } from './file-service.service';
@Controller('file-service')
export class FileServiceController {
    constructor(private fileService:FileServiceService){}
    @Post()
    @UseInterceptors(FileInterceptor("file"))
    uploadFile(@UploadedFile() file:Express.Multer.File){
        // console.log('file', file)
        if (!file) {
        throw new Error('No file uploaded!');
    }
       return this.fileService.upload(file)
    }

    @Delete(":id")
    deleteImage(@Param("id") id:string){
        return  this.fileService.delete(+id)
    }
}
