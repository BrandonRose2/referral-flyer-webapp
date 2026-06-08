import { describe, it, expect } from "vitest";
import { checkAuthStatus, listBuildingPhotos, getFolderItemId } from "./onedrive";

describe("OneDrive / Microsoft Graph API", () => {
  it("getFolderItemId returns correct ID for Walnut Hill", () => {
    const id = getFolderItemId("Walnut Hill");
    expect(id).toBe("016HNBEERWE44EEXPXNNG25ERQIJRXGNDZ");
  });

  it("getFolderItemId returns null for unknown building", () => {
    const id = getFolderItemId("Unknown Building XYZ");
    expect(id).toBeNull();
  });

  it("checkAuthStatus returns ok:true with valid token", async () => {
    const status = await checkAuthStatus();
    expect(status.ok).toBe(true);
    expect(status.user).toBeDefined();
    expect(status.user).toContain("apartmentcorp.com");
  }, 15000);

  it("listBuildingPhotos returns an array for Walnut Hill", async () => {
    const photos = await listBuildingPhotos("Walnut Hill");
    expect(Array.isArray(photos)).toBe(true);
    // May be empty if no photos uploaded yet, but should not throw
  }, 15000);
});
