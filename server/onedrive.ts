/**
 * Microsoft Graph API service for SharePoint/OneDrive photo integration.
 * Uses a delegated refresh token (obtained via device-code flow) to access
 * the Property Photos folder on aptrents-my.sharepoint.com.
 */
import axios from "axios";

const GRAPH_BASE = "https://graph.microsoft.com/v1.0";
const TOKEN_URL = "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";

// These are injected via environment secrets
const CLIENT_ID = process.env.MS_CLIENT_ID ?? "d3590ed6-52b3-4102-aeff-aad2292ab01c";
const REFRESH_TOKEN_ENV = process.env.MS_REFRESH_TOKEN ?? "";

// SharePoint drive and root folder IDs for Property Photos
const DRIVE_ID = process.env.MS_DRIVE_ID ?? "";
const ROOT_ITEM_ID = process.env.MS_ROOT_ITEM_ID ?? "";

// Building folder name → SharePoint item ID mapping
const BUILDING_FOLDER_IDS: Record<string, string> = {
  "135th Street Apts": "016HNBEERFKLN4ECEP6NHIVX54B64IFFZM",
  "Anaheim": "016HNBEEWXGAGS5WQG6FDZ6LYS5PV3OBTY",
  "Arbor Crest": "016HNBEEQRA5DNOSYZANH2D2MGQWV65AGS",
  "Boca Ciega": "016HNBEEWN5VB34ACVRREJREIR4KQPBVZ6",
  "Breckenridge Village": "016HNBEEQR3577A2GWQBEKH5RDN7LFQX3W",
  "Colonial Estates": "016HNBEEU6HJFNPARK2VAKPTM3LSNQI4K6",
  "Columbia Village": "016HNBEERCWU4FRJWNXFD2XCF7OREOGBPQ",
  "Coral Village": "016HNBEERW3BLN2D43WFHIYSUZ3URKIDL2",
  "Crossroads of Lees Summit": "016HNBEER5AW2ZQXCODZEIHJFHVJ23GHQ5",
  "Cumberland Apartments": "016HNBEEWJNGW44S6SKJEIKKK5VXHDXDUH",
  "Fairfax": "016HNBEETFIBU4RQEECVBIJKHGG3QDUX6H",
  "Forest View Senior": "016HNBEEVIARDY3MKSQJBJQX5K6JHOLAVM",
  "Gates on Manhattan": "016HNBEETSQYVFUIIYKJGIIGT5DEMTG6J6",
  "Grace Townhomes": "016HNBEEQXTN2TNN554FH32K3SZQSXL55W",
  "Granite Bayou": "016HNBEEUGKZLEPZOMMZCKUDMYXYB7ZR6S",
  "Granite Ridge": "016HNBEEQ3DO3DMQUPRBFLIFBMETAU2FEQ",
  "Grove Park Terrace": "016HNBEEUDHGBNCWFISJALH7TKSLSU22HT",
  "Holiday Apartments": "016HNBEESRTEZWEZPOANDI6EDKEWSG24XK",
  "Howell Place": "016HNBEEWJDLNOI6GVLNHIA43RBIQVGUDY",
  "Jefferson Arms": "016HNBEESMMZKRAES3LNDYU74HRY4KILY2",
  "La Promesa": "016HNBEETSJFITSC7EUVAICFV3QCMWEENH",
  "Lexington Arms": "016HNBEEWDYFMFCJAOCVAY6WKMCNNDKLUW",
  "Macedonia Garden": "016HNBEET6UDM67DJLYZE3FLFU4D72PA3Q",
  "Marrero 3": "016HNBEEQ4MZMLNKEI45E2EEB3U3GZ6CKH",
  "Midtown Manor": "016HNBEEQHYAV6CH7N5VBLAEZCL7YHAGSP",
  "New Wilmington Arms": "016HNBEEVXR6GDP6OITNE2FGNBZAL5UZP7",
  "North Pointe": "016HNBEEWA5TRL44WRHBA26YMW5KRA7MGF",
  "NWA NW Arkansas": "016HNBEEVVELMSJ3R355HY2K4VHIXGPMYM",
  "Oak Hills": "016HNBEEWF5DNZTTSJK5GIDCJY5AUE2BQV",
  "Pacific Pointe": "016HNBEESSDJSG3K3TCVDKEWFVRWMKRK5H",
  "Pelican Bay": "016HNBEEVVOY43LL7RUFBK2UQDQGBK4O6T",
  "Pirates Bend": "016HNBEEUXD6UOU7VZ2FDJART5NIQWBR5K",
  "River Garden": "016HNBEEQ3KQ4LTRH4SRGJLZMQZFQMLNJZ",
  "River Pointe": "016HNBEERLZTRKVKXYZRCIUGA5ETJOAY5O",
  "Riverchase": "016HNBEERLVVEH64BENJDYVKUGWBIYTHIX",
  "Ruby Diamond": "016HNBEEUFIY5Z6PO4GNBKX4QXHFNZYV67",
  "Silver Springs Terrace": "016HNBEEXGRSD2JY2W75B3IECPAJZYAB5S",
  "St Charles Place": "016HNBEERAZ2J562JR2FBIG7INVAIXFZTX",
  "Star Homes": "016HNBEEWVQDFKBA5QEZFKT76AZAIOG3EV",
  "Thomasville Church Homes": "016HNBEEUUDJVL6S3OQZHJ6NYHRVHABRWR",
  "Urban 1 and 2": "016HNBEEQ7DEDYUNWYBZDLLXE23IJL76WC",
  "Walnut Hill": "016HNBEERWE44EEXPXNNG25ERQIJRXGNDZ",
  "Windsor Yorkshire Village": "016HNBEEU6D7WCPRMIYFEZZHYNUTHXGU46",
};

// In-memory token cache
let cachedAccessToken: string | null = null;
let tokenExpiresAt: number = 0;
let currentRefreshToken: string = REFRESH_TOKEN_ENV;

export async function getAccessToken(): Promise<string> {
  const now = Date.now();
  // Return cached token if still valid (with 60s buffer)
  if (cachedAccessToken && now < tokenExpiresAt - 60_000) {
    return cachedAccessToken;
  }

  const refreshToken = currentRefreshToken || REFRESH_TOKEN_ENV;
  if (!refreshToken) {
    throw new Error("No Microsoft refresh token configured. Please set MS_REFRESH_TOKEN.");
  }

  try {
    const params = new URLSearchParams({
      client_id: CLIENT_ID,
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      scope: "Files.ReadWrite.All offline_access",
    });

    const res = await axios.post(TOKEN_URL, params.toString(), {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    cachedAccessToken = res.data.access_token;
    tokenExpiresAt = now + res.data.expires_in * 1000;
    // Update refresh token if a new one was issued
    if (res.data.refresh_token) {
      currentRefreshToken = res.data.refresh_token;
    }

    return cachedAccessToken!;
  } catch (err: any) {
    const detail = err?.response?.data ?? err?.message;
    throw new Error(`Failed to refresh Microsoft token: ${JSON.stringify(detail)}`);
  }
}

export function getFolderItemId(folderName: string): string | null {
  return BUILDING_FOLDER_IDS[folderName] ?? null;
}

export function getDriveId(): string {
  return DRIVE_ID || "b!4X_5zAnsiUu0C1KS4oMPGEZ1XTdM9pdBuWPBL1HtughMS34plgpVS7osu-2F64fQ";
}

export interface PhotoItem {
  id: string;
  name: string;
  size: number;
  downloadUrl?: string;
}

/**
 * List all image files in a building's SharePoint folder.
 */
export async function listBuildingPhotos(folderName: string): Promise<PhotoItem[]> {
  const itemId = getFolderItemId(folderName);
  if (!itemId) {
    return [];
  }

  const token = await getAccessToken();
  const driveId = getDriveId();

  try {
    const url = `${GRAPH_BASE}/drives/${encodeURIComponent(driveId)}/items/${itemId}/children?$top=100&$select=id,name,size,file`;
    const res = await axios.get(url, { headers: { Authorization: `Bearer ${token}` } });

    const items: PhotoItem[] = (res.data.value ?? [])
      .filter((item: any) => item.file && /\.(jpg|jpeg|png|gif|webp|bmp|heic|heif)$/i.test(item.name))
      .map((item: any) => ({
        id: item.id,
        name: item.name,
        size: item.size ?? 0,
      }));

    return items;
  } catch (err: any) {
    console.error("[OneDrive] listBuildingPhotos error:", err?.response?.data ?? err?.message);
    return [];
  }
}

/**
 * Get a temporary download URL for a specific photo.
 */
export async function getPhotoDownloadUrl(folderName: string, photoId: string): Promise<string | null> {
  const token = await getAccessToken();
  const driveId = getDriveId();

  try {
    const res = await axios.get(
      `${GRAPH_BASE}/drives/${encodeURIComponent(driveId)}/items/${photoId}?$select=id,name,@microsoft.graph.downloadUrl`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    return res.data["@microsoft.graph.downloadUrl"] ?? null;
  } catch (err: any) {
    console.error("[OneDrive] getPhotoDownloadUrl error:", err?.response?.data ?? err?.message);
    return null;
  }
}

/**
 * Upload a photo to a building's SharePoint folder.
 * Returns the created item's metadata.
 */
export async function uploadPhotoToFolder(
  folderName: string,
  fileName: string,
  fileBuffer: Buffer,
  mimeType: string
): Promise<{ id: string; name: string } | null> {
  const itemId = getFolderItemId(folderName);
  if (!itemId) {
    throw new Error(`Unknown folder: ${folderName}`);
  }

  const token = await getAccessToken();
  const driveId = getDriveId();

  // Use simple upload for files < 4MB, upload session for larger
  const MAX_SIMPLE = 4 * 1024 * 1024;

  try {
    if (fileBuffer.length <= MAX_SIMPLE) {
      const encodedName = encodeURIComponent(fileName);
      const res = await axios.put(
        `${GRAPH_BASE}/drives/${encodeURIComponent(driveId)}/items/${itemId}:/${encodedName}:/content`,
        fileBuffer,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": mimeType,
          },
        }
      );
      return { id: res.data.id, name: res.data.name };
    } else {
      // Create upload session for large files
      const sessionRes = await axios.post(
        `${GRAPH_BASE}/drives/${encodeURIComponent(driveId)}/items/${itemId}:/${encodeURIComponent(fileName)}:/createUploadSession`,
        { item: { "@microsoft.graph.conflictBehavior": "rename" } },
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
      );

      const uploadUrl = sessionRes.data.uploadUrl;
      const chunkSize = 3 * 1024 * 1024; // 3MB chunks
      let start = 0;
      let lastRes: any = null;

      while (start < fileBuffer.length) {
        const end = Math.min(start + chunkSize, fileBuffer.length);
        const chunk = fileBuffer.slice(start, end);
        lastRes = await axios.put(uploadUrl, chunk, {
          headers: {
            "Content-Range": `bytes ${start}-${end - 1}/${fileBuffer.length}`,
            "Content-Length": String(chunk.length),
          },
        });
        start = end;
      }

      return { id: lastRes?.data?.id, name: lastRes?.data?.name };
    }
  } catch (err: any) {
    console.error("[OneDrive] uploadPhotoToFolder error:", err?.response?.data ?? err?.message);
    throw err;
  }
}

/**
 * Check if the token is valid and Graph API is accessible.
 */
export async function checkAuthStatus(): Promise<{ ok: boolean; user?: string; error?: string }> {
  try {
    const token = await getAccessToken();
    const res = await axios.get(`${GRAPH_BASE}/me?$select=displayName,userPrincipalName`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { ok: true, user: res.data.userPrincipalName ?? res.data.displayName };
  } catch (err: any) {
    return { ok: false, error: err?.message ?? "Unknown error" };
  }
}
