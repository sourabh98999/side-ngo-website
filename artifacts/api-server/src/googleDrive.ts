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

const ROOT_DRIVE_NAME = "Side Website Uploads";

async function getSharedDriveId(): Promise<string> {
  const res = await drive.drives.list({
    q: `name='${ROOT_DRIVE_NAME}'`,
    fields: "drives(id, name)",
  });
  if (res.data.drives && res.data.drives.length > 0) {
    return res.data.drives[0].id!;
  }
  throw new Error(
    `Shared Drive "${ROOT_DRIVE_NAME}" not found. Please create it in Google Drive and add the service account as a Contributor.`
  );
}

async function findOrCreateFolder(
  name: string,
  parentId: string,
  driveId: string
): Promise<string> {
  const q = `name='${name}' and mimeType='application/vnd.google-apps.folder' and '${parentId}' in parents and trashed=false`;
  const res = await drive.files.list({
    q,
    fields: "files(id, name)",
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
    driveId,
    corpora: "drive",
  });

  if (res.data.files && res.data.files.length > 0) {
    return res.data.files[0].id!;
  }

  const folder = await drive.files.create({
    supportsAllDrives: true,
    requestBody: {
      name,
      mimeType: "application/vnd.google-apps.folder",
      parents: [parentId],
    },
    fields: "id",
  });
  return folder.data.id!;
}

async function makePublic(fileId: string) {
  await drive.permissions.create({
    fileId,
    supportsAllDrives: true,
    requestBody: { role: "reader", type: "anyone" },
  });
}

export async function uploadToDrive(
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string,
  folderPath: string[]
): Promise<string> {
  const driveId = await getSharedDriveId();

  let currentParent = driveId;
  for (const segment of folderPath) {
    currentParent = await findOrCreateFolder(segment, currentParent, driveId);
  }

  const stream = Readable.from(fileBuffer);

  const file = await drive.files.create({
    supportsAllDrives: true,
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
