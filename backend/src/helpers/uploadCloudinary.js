import {v2 as cloudinary} from 'cloudinary'

import { unlink } from 'node:fs/promises'

const subirImagenCloudinary = async (filePath, folder="Pacientes")=>{

    const {secure_url, public_id} = await cloudinary.uploader.upload(filePath, {folder})

    await unlink(filePath)

    return {secure_url, public_id}
}



export default subirImagenCloudinary