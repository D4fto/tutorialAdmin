import prisma from "../config/database";
import { uploadFileToS3 } from "./s3Service";
import { uploadPaths } from "../config/uploadPaths";
import { extractFileFromURL } from "../utils/extractFileFromURL";
import { getPresignedUrl, getPresignedUrls } from "./s3Service";

export async function uploadUserImage(userId: string, file: Express.Multer.File) {
  const fileUrl = await uploadFileToS3(
    file.originalname,
    file.buffer,
    file.mimetype,
    uploadPaths.images,
  );
  

  return await saveUserImagePath(userId, extractFileFromURL(fileUrl));
}

export async function saveUserImagePath(userId: string, imagePath: string) {
  return await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      image: imagePath,
    },
  });
}

export async function getUserImagePath(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      image: true,
    },
  });
  return user?.image || null;
}
export async function getUserImagesPath(userIds: string[]) {
  const users = await prisma.user.findMany({
    where: {
      id: {
        in: userIds,
      },
    },
    select: {
      id: true,
      image: true,
    },
  });
  return users || null;
}

export async function getUserImagePresignedUrl(imagePath: string, expiresIn?: number) {
  return await getPresignedUrl(uploadPaths.images+imagePath, expiresIn);
}

export async function getPresignedsUrlsFromIds(userIds: string[], expiresIn?: number) {

  const users = await getUserImagesPath(userIds);
  console.log('users fetched for presigned URLs:', users);
  const imageKeys = users
    .filter(user => user.image)
    .map(user => uploadPaths.images + user.image);

  const presignedUrls = await getPresignedUrls(imageKeys, expiresIn);

  const urlMap: { [key: string]: string } = {};
  users.map(user => {
    urlMap[user.id] = user.image ? presignedUrls.find(urlObj => urlObj.key === uploadPaths.images + user.image)?.url || '' : 'no-image';
  });

  return urlMap;
}