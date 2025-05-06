import { S3Client } from "@aws-sdk/client-s3";
import { CloudFrontClient } from "@aws-sdk/client-cloudfront";

export const bucketName = process.env.BUCKET_NAME as string;
const bucketRegion = process.env.BUCKET_REGION;
const accessKey = process.env.ACCESS_KEY as string;
const secretAccessKey = process.env.SECRET_ACCESS_KEY as string;

export const distributionId = process.env.CLOUDFRONT_DISTRIBUTION_ID as string;
export const cloudFrontUrl = process.env.CLOUDFRONT_URL as string;

export const s3 = new S3Client({
  credentials: {
    accessKeyId: accessKey,
    secretAccessKey: secretAccessKey,
  },
  region: bucketRegion,
});

export const cloudFront = new CloudFrontClient({
  credentials: {
    accessKeyId: accessKey,
    secretAccessKey: secretAccessKey,
  },
  region: bucketRegion,
});
