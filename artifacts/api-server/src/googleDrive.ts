import { google } from "googleapis";
import { Readable } from "stream";

function getAuth() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT;
  if (!raw) throw new Error("GOOGLE_SERVICE_ACCOUNT env var not set");
  const credentials = JSON.parse(raw);
  return new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/drive"],
  });
}

const drive = google.drive({ version: "v3", auth: getAuth() });

async function findOrCreateFolder(name: string, parentId: string | null): Promise<string> {
  const query = parentId
    ? `name='${name}' and mimeType='application/vnd.google-apps.folder' and '${parentId}' in parents and trashed=false`
    : `name='${name}' and mimeType='application/vnd.google-apps.folder' and trashed=false`;

  const res = await drive.files.list({
    q: query,
    fields: "files(id, name)",
    spaces: "drive",
  });

  if (res.data.files && res.data.files.length > 0) {
    return res.data.files[0].id!;
  }

  const meta: any = {
    name,
    mimeType: "application/vnd.google-apps.folder",
  };
  if (parentId) meta.parents = [parentId];

  const folder = await drive.files.create({
    requestBody: meta,
    fields: "id",
  });
  return folder.data.id!;
}

async function makePublic(fileId: string) {
  await drive.permissions.create({
    fileId,
    requestBody: { role: "reader", type: "anyone" },
  });
}

export async function uploadToDrive(
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string,
  folderPath: string[]
): Promise<string> {
  const rootFolderId = await findOrCreateFolder("Side Website Uploads", null);

  let currentParent = rootFolderId;
  for (const segment of folderPath) {
    currentParent = await findOrCreateFolder(segment, currentParent);
  }

  const stream = Readable.from(fileBuffer);

  const file = await drive.files.create({
    requestBody: {
      name: fileName,
      parents: [currentParent],
    },
    media: {
      mimeType,
      body: stream,
    },
    fields: "id",
  });

  const fileId = file.data.id!;
  await makePublic(fileId);

  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}
