import { S3Client, type S3ClientConfig } from "@aws-sdk/client-s3";

let _s3: S3Client | null = null;

function getS3Client(): S3Client {
  if (!_s3) {
    const s3Config: S3ClientConfig = {
      region: process.env.STORAGE_REGION,
      credentials: {
        accessKeyId: process.env.STORAGE_ACCESS_KEY!,
        secretAccessKey: process.env.STORAGE_SECRET_KEY!,
      },
      endpoint: process.env.STORAGE_ENDPOINT,
      forcePathStyle: true,
    };
    _s3 = new S3Client(s3Config);
  }
  return _s3;
}

// Backward-compatible default export with lazy init
export default new Proxy({} as S3Client, {
  get(_, prop) {
    return (getS3Client() as any)[prop];
  },
});
