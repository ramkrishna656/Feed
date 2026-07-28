const ImageKit = require('@imagekit/nodejs')

const imagekit = new ImageKit({
    publicKey: "public_nM1UregQO2syhZoY3UFitruSzg0",
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: "https://ik.imagekit.io/v2254z4z"
})

// buffer->imageKit(buffer.toString("base64"),file:Buffer) -> ImageKit takes only file, 
// we convert buffer to base64 string using toString("base64"), and then pass it to the file
// use .env file for secure private api keys INSTALL NPM I DOTENV

async function uplaodFile(buffer, mimetype){
    const response = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: `image-${Date.now()}.jpg`,
        folder: "uploads"
    })

    return response;
}

module.exports = { uplaodFile }
    