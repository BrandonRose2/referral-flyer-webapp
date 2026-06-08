import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import {
  checkAuthStatus,
  listBuildingPhotos,
  getPhotoDownloadUrl,
  uploadPhotoToFolder,
  getFolderItemId,
} from "./onedrive";

export const flyerRouter = router({
  /**
   * Check if the Microsoft Graph API token is valid.
   */
  authStatus: publicProcedure.query(async () => {
    return await checkAuthStatus();
  }),

  /**
   * List all photos in a building's SharePoint folder.
   * folderName must match one of the keys in BUILDING_FOLDER_IDS.
   */
  listPhotos: publicProcedure
    .input(z.object({ folderName: z.string() }))
    .query(async ({ input }) => {
      const photos = await listBuildingPhotos(input.folderName);
      return { photos };
    }),

  /**
   * Get a temporary download URL for a specific photo by its item ID.
   */
  photoUrl: publicProcedure
    .input(z.object({ folderName: z.string(), photoId: z.string() }))
    .query(async ({ input }) => {
      const url = await getPhotoDownloadUrl(input.folderName, input.photoId);
      return { url };
    }),

  /**
   * Upload a base64-encoded photo to a building's SharePoint folder.
   */
  uploadPhoto: publicProcedure
    .input(
      z.object({
        folderName: z.string(),
        fileName: z.string(),
        base64Data: z.string(), // base64 encoded file content
        mimeType: z.string().default("image/jpeg"),
      })
    )
    .mutation(async ({ input }) => {
      const buffer = Buffer.from(input.base64Data, "base64");
      const result = await uploadPhotoToFolder(
        input.folderName,
        input.fileName,
        buffer,
        input.mimeType
      );
      return { success: true, item: result };
    }),

  /**
   * Check if a folder exists for a given building name.
   */
  folderExists: publicProcedure
    .input(z.object({ folderName: z.string() }))
    .query(async ({ input }) => {
      const itemId = getFolderItemId(input.folderName);
      return { exists: !!itemId, itemId };
    }),
});
