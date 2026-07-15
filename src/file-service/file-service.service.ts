import { Injectable, NotFoundException, UploadedFile } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {v2 as cloudinary,UploadApiResponse, UploadStream} from "cloudinary"
import { PrismaService } from 'src/prisma/prisma.service';
@Injectable()
export class FileServiceService {
constructor(config:ConfigService,private prisma:PrismaService){
    cloudinary.config({
        api_key:config.get<string>("api_key"),
        cloud_name:config.get<string>("cloud_name"),
        api_secret:config.get<string>("api_secret"),
        
    })

    
}
async upload(file:Express.Multer.File){

    const filename=file.originalname
    console.log('file.buffer', file.buffer)

    let result=await this.uploadToCloudinary(file.buffer)

    let newlyCreatedPost=await this.prisma.image.create({
        data:{
            filename,
            public_id:result.public_id,
            secure_url:result.secure_url
        }
    })
        return newlyCreatedPost
    }

    async delete(id:number){

        const createdImage=await this.prisma.image.findUnique({
            where:{id}
        })

        if (!createdImage){
            throw new NotFoundException(`No Image Found With The Given Id :${id}`)
        }
        const result =await cloudinary.uploader.destroy(createdImage.public_id)
        return result
    }

    async uploadToCloudinary(buffer:Buffer) :Promise<UploadApiResponse>{
        return new Promise((resolve,reject) => {
          const uploadStream= cloudinary.uploader.upload_stream({folder:"uploads"},(error,result) => {
            if (error){
                reject(error)
                console.log('error', error)
            }
            if (result){
                resolve(result)
            }
          }
          
          )
          uploadStream.end(buffer)
        
        }
        )
    }
}
