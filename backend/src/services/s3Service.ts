import { s3 } from "../config/s3";
import { PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "../config/env";

export async function uploadFileToS3(
	fileName: string,
	fileBuffer: Buffer,
	mimeType: string,
  path?: string,
) {
	const bucketName = env.AWS_S3_BUCKET_NAME!;
	const key = `${path || ''}${Date.now()}-${fileName}`;

	const uploadParams = {
		Bucket: bucketName,
		Key: key,
		Body: fileBuffer,
		ContentType: mimeType,
	};

	try {
		const command = new PutObjectCommand(uploadParams);
		await s3.send(command);
		const fileUrl = `https://${bucketName}.s3.amazonaws.com/${key}`;
		return fileUrl;
	} catch (error) {
		throw error;
	}
}

export async function getPresignedUrl(path: string, expiresIn?: number) {
  const command = new GetObjectCommand({
    Bucket: env.AWS_S3_BUCKET_NAME!,
    Key: path,
  });
	if(expiresIn){
		const url = await getSignedUrl(s3, command, { expiresIn: expiresIn });
		return url;
	}
	const url = await getSignedUrl(s3, command); 
	return url;
}

export async function getPresignedUrls(keys: string[], expiresIn?: number) {
	const bucket = env.AWS_S3_BUCKET_NAME!;
  
  const urlPromises = keys.map(async (key) => {
		const command = new GetObjectCommand({
			Bucket: bucket,
      Key: key,
    });
		if(expiresIn){
			const url = await getSignedUrl(s3, command, { expiresIn: expiresIn });
			return { key, url };
		}
		const url = await getSignedUrl(s3, command); 
    return { key, url };
  });

  return Promise.all(urlPromises);
}