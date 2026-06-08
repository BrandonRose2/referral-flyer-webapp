import { useState, useRef, useCallback, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { PROPERTIES, REGIONS, getDisplayName } from "@/lib/propertyData";
import { toast } from "sonner";
import { Printer, Upload, CheckCircle, AlertCircle, Loader2, CloudOff, Cloud } from "lucide-react";

// ─── Flyer Preview Component ───────────────────────────────────────────────
interface FlyerPreviewProps {
  propertyName: string;
  displayName: string;
  suffix: string;
  phone: string;
  heroImageUrl: string;
}

function FlyerPreview({ propertyName, displayName, suffix, phone, heroImageUrl }: FlyerPreviewProps) {
  const badgeName = suffix && !propertyName.toLowerCase().includes(suffix.toLowerCase())
    ? propertyName.toUpperCase()
    : propertyName.toUpperCase();
  const badgeSub = suffix && !propertyName.toLowerCase().includes(suffix.toLowerCase())
    ? suffix.toUpperCase()
    : "";

  const nameLen = badgeName.length;
  const nameFontSize = nameLen > 14 ? "16px" : nameLen > 10 ? "19px" : "22px";

  return (
    <div id="flyer" style={{
      width: "816px",
      minHeight: "1056px",
      height: "1056px",
      background: "#f5f5f5",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      boxShadow: "0 10px 50px rgba(0,0,0,0.7)",
      position: "relative",
      fontFamily: "'Open Sans', Arial, sans-serif",
    }}>

      {/* ══ HERO ══ */}
      <div style={{ position: "relative", width: "100%", height: "400px", flexShrink: 0, overflow: "hidden", background: "#1a3a5c" }}>
        {heroImageUrl ? (
          <img
            src={heroImageUrl}
            alt="Property"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #0f2744 0%, #1a4a7a 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#4a6a8a", fontSize: "18px", fontFamily: "Arial" }}>Select a property to load photos</span>
          </div>
        )}

        {/* Dark gradient overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 30%, rgba(15,39,68,0.55) 55%, rgba(15,39,68,0.82) 100%)",
          zIndex: 1,
        }} />

        {/* Navy blob badge */}
        <div style={{
          position: "absolute", top: 0, left: 0,
          width: "230px", height: "260px",
          background: "#0f2744",
          borderRadius: "0 0 60% 0 / 0 0 55% 0",
          zIndex: 3,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          padding: "18px 20px 30px 20px",
        }}>
          {/* Green tail */}
          <div style={{
            position: "absolute", bottom: "-18px", left: 0,
            width: "180px", height: "40px",
            background: "#16a34a",
            borderRadius: "0 0 50% 0",
            zIndex: -1,
          }} />
          <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: nameFontSize, fontWeight: 900, color: "#fff", textTransform: "uppercase", letterSpacing: "1px", textAlign: "center", lineHeight: 1.1, wordBreak: "break-word" }}>
            {badgeName}
          </div>
          {badgeSub && (
            <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "9px", fontWeight: 700, color: "#a8d5b5", textTransform: "uppercase", letterSpacing: "4px", textAlign: "center", marginTop: "4px" }}>
              {badgeSub}
            </div>
          )}
          <div style={{ width: "70px", height: "2px", background: "#4ade80", marginTop: "5px", borderRadius: "1px" }} />
        </div>

        {/* Speed lines */}
        <div style={{ position: "absolute", bottom: "60px", right: "22px", zIndex: 4, display: "flex", flexDirection: "column", gap: "5px", transform: "rotate(-30deg)" }}>
          <span style={{ display: "block", width: "40px", height: "5px", background: "rgba(255,255,255,0.8)", borderRadius: "2px" }} />
          <span style={{ display: "block", width: "28px", height: "4px", background: "rgba(255,255,255,0.8)", borderRadius: "2px" }} />
          <span style={{ display: "block", width: "18px", height: "3px", background: "rgba(255,255,255,0.8)", borderRadius: "2px" }} />
        </div>

        {/* Headline */}
        <div style={{ position: "absolute", bottom: "18px", left: "20px", right: "20px", zIndex: 4 }}>
          <span style={{ fontFamily: "'Bebas Neue', Impact, Arial, sans-serif", fontSize: "90px", fontWeight: 400, color: "#fff", textTransform: "uppercase", lineHeight: 0.88, letterSpacing: "1px", textShadow: "3px 3px 0 rgba(0,0,0,0.5), 0 0 20px rgba(0,0,0,0.7)", display: "block" }}>
            REFER A FRIEND,
          </span>
          <span style={{ fontFamily: "'Bebas Neue', Impact, Arial, sans-serif", fontSize: "90px", fontWeight: 400, color: "#4ade80", textTransform: "uppercase", lineHeight: 0.88, letterSpacing: "1px", textShadow: "3px 3px 0 rgba(0,0,0,0.5), 0 0 20px rgba(0,0,0,0.7)", display: "block" }}>
            GET REWARDED!
          </span>
        </div>
      </div>

      {/* ══ GREEN BANNER ══ */}
      <div style={{ background: "#16a34a", padding: "10px 24px", textAlign: "center", flexShrink: 0, position: "relative", zIndex: 2 }}>
        <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "18px", fontWeight: 800, color: "#fff", textTransform: "uppercase", letterSpacing: "2.5px" }}>
          OUR RESIDENT REFERRAL PROGRAM
        </div>
      </div>

      {/* ══ BODY ══ */}
      <div style={{ flex: 1, background: "#fff", padding: "18px 22px 14px 22px", display: "flex", flexDirection: "column", gap: "14px" }}>

        {/* Love row */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexShrink: 0 }}>
          {/* People silhouettes */}
          <div style={{ flexShrink: 0, width: "108px" }}>
            <svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg" width="108" height="100">
              <circle cx="44" cy="44" r="20" fill="#0d9488"/>
              <ellipse cx="44" cy="90" rx="26" ry="28" fill="#0d9488"/>
              <circle cx="82" cy="48" r="17" fill="#16a34a"/>
              <ellipse cx="82" cy="92" rx="22" ry="25" fill="#16a34a"/>
              <circle cx="68" cy="82" r="8" fill="#0d9488"/>
              <circle cx="60" cy="86" r="7" fill="#16a34a"/>
              <circle cx="50" cy="18" r="18" fill="#0f2744"/>
              <polygon points="40,30 50,36 55,28" fill="#0f2744"/>
              <path d="M50,24 C50,24 42,17 42,12.5 C42,9.5 44.5,7 47.5,7 C49,7 50,8.2 50,8.2 C50,8.2 51,7 52.5,7 C55.5,7 58,9.5 58,12.5 C58,17 50,24 50,24 Z" fill="#fff"/>
            </svg>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "20px", fontWeight: 800, color: "#0f2744", lineHeight: 1.25 }}>
              Love living at <span style={{ color: "#16a34a" }}>{displayName}</span>?<br />Share the experience!
            </div>
            <div style={{ width: "55px", height: "3px", background: "#16a34a", borderRadius: "2px", margin: "6px 0 10px 0" }} />
            <div style={{ fontSize: "14px", color: "#333", lineHeight: 1.55 }}>
              For every person you refer that moves in, we will give <em style={{ fontStyle: "italic", fontWeight: 700, color: "#0f2744" }}>you</em>
            </div>
          </div>

          {/* $200 badge */}
          <div style={{
            flexShrink: 0, width: "130px", height: "130px",
            background: "#0ea5e9", borderRadius: "50%",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            textAlign: "center", padding: "10px",
            boxShadow: "0 0 0 4px #fff, 0 0 0 7px #0ea5e9, 0 4px 20px rgba(14,165,233,0.45)",
          }}>
            <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "20px", fontWeight: 900, color: "#fff", lineHeight: 1, marginBottom: "-4px" }}>$</div>
            <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "54px", fontWeight: 900, color: "#fff", lineHeight: 0.85 }}>200</div>
            <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "9px", fontWeight: 700, color: "#e0f2fe", textTransform: "uppercase", letterSpacing: "0.5px", lineHeight: 1.4, marginTop: "3px" }}>ON YOUR<br />TENANT<br />LEDGER!</div>
          </div>
        </div>

        {/* IT'S EASY + Fine Print */}
        <div style={{ display: "flex", gap: "14px", flex: 1, alignItems: "stretch" }}>

          {/* IT'S EASY box */}
          <div style={{ flex: 1.2, background: "#0f2744", borderRadius: "12px", padding: "16px 18px 18px 18px", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{ width: "38px", height: "38px", background: "#16a34a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{ fontFamily: "'Bebas Neue', Montserrat, Arial, sans-serif", fontSize: "28px", fontWeight: 400, color: "#fff", letterSpacing: "1px", lineHeight: 1 }}>IT'S EASY!</div>
            </div>
            <div style={{ width: "60px", height: "2px", background: "#4ade80", borderRadius: "1px", marginBottom: "12px" }} />
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { n: "1", bold: "REFER", rest: " your friends, family, or co-workers." },
                { n: "2", bold: "THEY", rest: " apply and move in." },
                { n: "3", bold: "YOU", rest: " get $200 on your tenant ledger!" },
              ].map(step => (
                <li key={step.n} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "13.5px", color: "#d0dde8", lineHeight: 1.5 }}>
                  <div style={{ background: "#16a34a", color: "#fff", fontWeight: 900, fontSize: "11px", width: "22px", height: "22px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px", fontFamily: "'Montserrat', Arial, sans-serif" }}>
                    {step.n}
                  </div>
                  <span><strong style={{ color: "#fff", fontWeight: 800 }}>{step.bold}</strong>{step.rest}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Fine Print box */}
          <div style={{ flex: 1, border: "2.5px solid #0f2744", borderRadius: "12px", padding: "14px 16px", display: "flex", flexDirection: "column", alignItems: "center", background: "#fff" }}>
            <div style={{ width: "44px", height: "44px", background: "#dcfce7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "8px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="3" width="13" height="17" rx="2" stroke="#16a34a" strokeWidth="2"/>
                <circle cx="17" cy="17" r="5" fill="#16a34a"/>
                <path d="M15 17l1.5 1.5L19 15" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="7" y1="8" x2="14" y2="8" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="7" y1="11" x2="14" y2="11" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="7" y1="14" x2="11" y2="14" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "13px", fontWeight: 900, color: "#0f2744", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px", textAlign: "center" }}>THE FINE PRINT:</div>
            <div style={{ fontSize: "13px", color: "#333", lineHeight: 1.65, textAlign: "left" }}>
              The person you refer must pay full rent on time at least <strong style={{ color: "#0f2744", fontWeight: 700 }}>twice</strong> before we add the credit to your account.
            </div>
          </div>
        </div>
      </div>

      {/* ══ TAGLINE ══ */}
      <div style={{ background: "#16a34a", flexShrink: 0, padding: "16px 24px" }}>
        <div style={{ fontFamily: "'Caveat', cursive", fontSize: "32px", fontWeight: 700, color: "#0f2744", textAlign: "center", lineHeight: 1.2 }}>
          Good neighbors make the best community!
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <div style={{ background: "#f5f5f5", padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, gap: "12px" }}>
        {/* Megaphone badge */}
        <div style={{ background: "#0f2744", borderRadius: "50%", width: "88px", height: "88px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0, padding: "8px", textAlign: "center" }}>
          <svg width="30" height="26" viewBox="0 0 36 28" fill="none">
            <path d="M30,3 L12,10 L12,18 L30,25 Z" fill="white"/>
            <rect x="3" y="10" width="9" height="8" rx="1" fill="white"/>
            <path d="M5,18 L7,26" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <path d="M32,10 C34,11.5 34,16.5 32,18" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
            <path d="M34,7 C38,9.5 38,18.5 34,21" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          </svg>
          <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "8px", fontWeight: 800, color: "#fff", textTransform: "uppercase", letterSpacing: "0.3px", lineHeight: 1.5, marginTop: "3px" }}>
            SPREAD<br />THE WORD.<br />ENJOY THE<br />REWARDS!
          </div>
        </div>

        <div style={{ flex: 1, textAlign: "center", padding: "0 10px" }}>
          <div style={{ fontFamily: "'Open Sans', Arial, sans-serif", fontSize: "13px", color: "#444", lineHeight: 1.5 }}>Thank you for being a part of</div>
          <div style={{ fontFamily: "'Open Sans', Arial, sans-serif", fontSize: "14px", fontWeight: 700, color: "#0f2744" }}>{displayName}!</div>
          <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "13px", fontWeight: 700, color: "#0f2744", marginTop: "2px" }}>{phone}</div>
        </div>

        {/* EHO Logo — Equal Housing Opportunity */}
        <div style={{ flexShrink: 0, textAlign: "center" }}>
          <svg viewBox="0 0 72 90" width="64" height="80" xmlns="http://www.w3.org/2000/svg">
            {/*
              Official EHO logo:
              - House shape: solid black outline (stroke only, white interior)
              - Equal sign (two horizontal bars) centered inside the house body
              - "EQUAL HOUSING" and "OPPORTUNITY" text below
            */}
            {/* House walls + roof as one closed path */}
            <path
              d="M36 4 L68 30 L60 30 L60 68 L12 68 L12 30 L4 30 Z"
              fill="white"
              stroke="#1a1a1a"
              strokeWidth="4.5"
              strokeLinejoin="miter"
            />
            {/* Equal sign — two solid black bars */}
            <rect x="22" y="40" width="28" height="6" rx="0.5" fill="#1a1a1a"/>
            <rect x="22" y="52" width="28" height="6" rx="0.5" fill="#1a1a1a"/>
            {/* Text */}
            <text x="36" y="79" textAnchor="middle" fontSize="6.8" fontWeight="900" fill="#1a1a1a" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="0.2">EQUAL HOUSING</text>
            <text x="36" y="88" textAnchor="middle" fontSize="6.8" fontWeight="900" fill="#1a1a1a" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="0.2">OPPORTUNITY</text>
          </svg>
        </div>
      </div>

      {/* ══ BOTTOM BAR ══ */}
      <div style={{ background: "#0f2744", padding: "7px 24px", textAlign: "center", flexShrink: 0 }}>
        <div style={{ fontFamily: "'Open Sans', Arial, sans-serif", fontSize: "11px", color: "#b0c4de", fontStyle: "italic" }}>
          Questions? Contact the Leasing Office for details.
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function FlyerGenerator() {
  const [selectedProperty, setSelectedProperty] = useState("Walnut Hill");
  const [heroImageUrl, setHeroImageUrl] = useState("");
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [uploadMessage, setUploadMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const propData = PROPERTIES[selectedProperty];
  const displayName = propData ? getDisplayName(selectedProperty, propData.suffix) : selectedProperty;

  // Auth status
  const { data: authStatus } = trpc.flyer.authStatus.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });

  // Photo list
  const { data: photoData, isLoading: photosLoading, refetch: refetchPhotos } = trpc.flyer.listPhotos.useQuery(
    { folderName: propData?.folderName ?? "" },
    {
      enabled: !!propData?.folderName,
      retry: false,
      refetchOnWindowFocus: false,
    }
  );

  // Auto-select first photo when property changes
  useEffect(() => {
    setHeroImageUrl("");
  }, [selectedProperty]);

  useEffect(() => {
    if (photoData?.photos && photoData.photos.length > 0) {
      // We'll load the first photo URL via the photoUrl query
    }
  }, [photoData]);

  // Upload mutation
  const uploadMutation = trpc.flyer.uploadPhoto.useMutation({
    onSuccess: (data) => {
      setUploadStatus("success");
      setUploadMessage(`✅ Photo uploaded to OneDrive → Property Photos → ${propData?.folderName}`);
      refetchPhotos();
      setTimeout(() => setUploadStatus("idle"), 5000);
    },
    onError: (err) => {
      setUploadStatus("error");
      setUploadMessage(`⚠️ Upload failed: ${err.message}`);
      setTimeout(() => setUploadStatus("idle"), 6000);
    },
  });

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length || !propData) return;

    setUploadStatus("uploading");
    setUploadMessage(`Uploading ${files.length} photo${files.length > 1 ? "s" : ""} to ${propData.folderName}…`);

    for (const file of files) {
      const reader = new FileReader();
      await new Promise<void>((resolve) => {
        reader.onload = async (ev) => {
          const dataUrl = ev.target?.result as string;
          const base64 = dataUrl.split(",")[1];
          await uploadMutation.mutateAsync({
            folderName: propData.folderName,
            fileName: file.name,
            base64Data: base64,
            mimeType: file.type || "image/jpeg",
          });
          resolve();
        };
        reader.readAsDataURL(file);
      });
    }

    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [propData, uploadMutation]);

  const handlePrint = () => window.print();

  return (
    <>
      {/* ── Print CSS ── */}
      <style>{`
        @media print {
          body, html { background: #fff !important; margin: 0; padding: 0; }
          .no-print { display: none !important; }
          .print-wrap { padding: 0 !important; background: #fff !important; display: block !important; }
          #flyer {
            width: 8.5in !important;
            height: 11in !important;
            box-shadow: none !important;
            margin: 0 !important;
            min-height: 0 !important;
          }
        }
        @page { size: letter portrait; margin: 0; }
      `}</style>

      {/* ── Controls Bar ── */}
      <div className="no-print" style={{
        background: "#1a1a2e",
        padding: "14px 24px",
        display: "flex",
        flexWrap: "wrap",
        gap: "14px",
        alignItems: "flex-end",
        borderBottom: "3px solid #0f3460",
      }}>
        {/* Logo / Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px", marginRight: "8px" }}>
          <div style={{ fontFamily: "'Montserrat', Arial, sans-serif", fontSize: "13px", fontWeight: 800, color: "#4fc3f7", letterSpacing: "1px", textTransform: "uppercase" }}>
            Apartment Corp
          </div>
          <div style={{ fontFamily: "Arial", fontSize: "10px", color: "#556", letterSpacing: "0.5px" }}>
            Referral Flyer Generator
          </div>
        </div>

        {/* Property Selector */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: "#8892b0", fontFamily: "Arial" }}>
            Select Property
          </label>
          <select
            value={selectedProperty}
            onChange={(e) => setSelectedProperty(e.target.value)}
            style={{ background: "#0f3460", color: "#fff", border: "1px solid #2d4a7a", borderRadius: "6px", padding: "8px 12px", fontSize: "13px", minWidth: "300px", outline: "none", fontFamily: "Arial" }}
          >
            {REGIONS.map(region => (
              <optgroup key={region} label={`── ${region} ──`}>
                {Object.entries(PROPERTIES)
                  .filter(([, d]) => d.region === region)
                  .map(([name]) => (
                    <option key={name} value={name}>{name} – {PROPERTIES[name].phone.split(" ")[0]}</option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Phone display */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: "#8892b0", fontFamily: "Arial" }}>
            Office Phone
          </label>
          <div style={{ background: "#0f3460", color: "#7ec8e3", border: "1px solid #2d4a7a", borderRadius: "6px", padding: "8px 12px", fontSize: "13px", fontFamily: "Arial", minWidth: "220px" }}>
            {propData?.phone ?? "—"}
          </div>
        </div>

        {/* Photo Gallery */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px", flex: 1, minWidth: "300px" }}>
          <label style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.7px", color: "#8892b0", fontFamily: "Arial", display: "flex", alignItems: "center", gap: "8px" }}>
            🖼️ Property Photos
            {authStatus?.ok ? (
              <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", fontWeight: 400, color: "#66bb6a" }}>
                <Cloud size={12} /> Connected to OneDrive
              </span>
            ) : (
              <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", fontWeight: 400, color: "#ef9a9a" }}>
                <CloudOff size={12} /> {authStatus ? "OneDrive error" : "Checking…"}
              </span>
            )}
          </label>

          <PhotoGallery
            photos={photoData?.photos ?? []}
            isLoading={photosLoading}
            folderName={propData?.folderName ?? ""}
            onSelectPhoto={setHeroImageUrl}
            selectedUrl={heroImageUrl}
          />

          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "4px", flexWrap: "wrap" }}>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadStatus === "uploading"}
              style={{
                background: "linear-gradient(135deg, #1565c0, #0d47a1)",
                color: "#fff", border: "none", borderRadius: "6px",
                padding: "6px 14px", fontSize: "12px", fontWeight: 700,
                cursor: uploadStatus === "uploading" ? "not-allowed" : "pointer",
                fontFamily: "Arial", display: "flex", alignItems: "center", gap: "6px",
                opacity: uploadStatus === "uploading" ? 0.7 : 1,
              }}
            >
              {uploadStatus === "uploading" ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
              Upload Photo to OneDrive
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: "none" }}
              onChange={handleFileSelect}
            />
            <span style={{ fontSize: "10px", color: "#556", fontFamily: "Arial" }}>
              ☁️ <strong style={{ color: "#4fc3f7" }}>OneDrive → Property Photos → {propData?.folderName ?? "…"}</strong>
            </span>
          </div>

          {uploadStatus !== "idle" && (
            <div style={{
              fontSize: "11px", fontFamily: "Arial", marginTop: "4px",
              padding: "4px 10px", borderRadius: "5px",
              background: uploadStatus === "success" ? "#1b5e20" : uploadStatus === "error" ? "#7f0000" : "#0d2a4a",
              color: uploadStatus === "success" ? "#a5d6a7" : uploadStatus === "error" ? "#ef9a9a" : "#90caf9",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              {uploadStatus === "success" && <CheckCircle size={12} />}
              {uploadStatus === "error" && <AlertCircle size={12} />}
              {uploadStatus === "uploading" && <Loader2 size={12} className="animate-spin" />}
              {uploadMessage}
            </div>
          )}
        </div>

        {/* Print button */}
        <button
          onClick={handlePrint}
          style={{
            background: "linear-gradient(135deg, #4caf50, #2e7d32)",
            color: "#fff", border: "none", borderRadius: "8px",
            padding: "10px 28px", fontSize: "14px", fontWeight: 700,
            cursor: "pointer", alignSelf: "flex-end", fontFamily: "Arial",
            letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "8px",
          }}
        >
          <Printer size={16} />
          Print / Save as PDF
        </button>
      </div>

      {/* ── Flyer Preview ── */}
      <div className="print-wrap" style={{ display: "flex", justifyContent: "center", padding: "28px", background: "#2b2b2b" }}>
        <FlyerPreview
          propertyName={selectedProperty}
          displayName={displayName}
          suffix={propData?.suffix ?? ""}
          phone={propData?.phone ?? ""}
          heroImageUrl={heroImageUrl}
        />
      </div>
    </>
  );
}

// ─── Photo Gallery Sub-component ────────────────────────────────────────────
interface PhotoGalleryProps {
  photos: Array<{ id: string; name: string; size: number }>;
  isLoading: boolean;
  folderName: string;
  onSelectPhoto: (url: string) => void;
  selectedUrl: string;
}

function PhotoGallery({ photos, isLoading, folderName, onSelectPhoto, selectedUrl }: PhotoGalleryProps) {
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", gap: "8px",
      background: "#0a1628", border: "1px solid #2d4a7a",
      borderRadius: "8px", padding: "10px",
      minHeight: "80px", maxHeight: "160px", overflowY: "auto",
      alignItems: "center",
    }}>
      {isLoading ? (
        <span style={{ fontSize: "11px", color: "#8892b0", fontFamily: "Arial", display: "flex", alignItems: "center", gap: "6px" }}>
          <Loader2 size={12} className="animate-spin" /> Loading from OneDrive…
        </span>
      ) : photos.length === 0 ? (
        <span style={{ fontSize: "11px", color: "#556", fontFamily: "Arial" }}>
          No photos yet. Click <strong style={{ color: "#4fc3f7" }}>Upload Photo to OneDrive</strong> to add photos for this building.
        </span>
      ) : (
        photos.map((photo) => (
          <PhotoThumb
            key={photo.id}
            photoId={photo.id}
            name={photo.name}
            folderName={folderName}
            isSelected={false}
            onSelect={onSelectPhoto}
          />
        ))
      )}
    </div>
  );
}

interface PhotoThumbProps {
  photoId: string;
  name: string;
  folderName: string;
  isSelected: boolean;
  onSelect: (url: string) => void;
}

function PhotoThumb({ photoId, name, folderName, isSelected, onSelect }: PhotoThumbProps) {
  const [selected, setSelected] = useState(isSelected);
  const { data, isLoading } = trpc.flyer.photoUrl.useQuery(
    { folderName, photoId },
    { enabled: !!photoId, retry: false, refetchOnWindowFocus: false, staleTime: 5 * 60 * 1000 }
  );

  const url = data?.url ?? "";

  return (
    <div
      onClick={() => {
        if (url) {
          setSelected(true);
          onSelect(url);
        }
      }}
      title={name}
      style={{
        width: "80px", height: "60px",
        borderRadius: "5px",
        cursor: url ? "pointer" : "default",
        border: `3px solid ${selected ? "#4fc3f7" : "transparent"}`,
        transition: "border-color 0.15s",
        overflow: "hidden",
        background: "#1a2a3a",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {isLoading ? (
        <Loader2 size={16} color="#4a6a8a" className="animate-spin" />
      ) : url ? (
        <img
          src={url}
          alt={name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      ) : (
        <span style={{ fontSize: "9px", color: "#4a6a8a", textAlign: "center", padding: "2px" }}>⚠️</span>
      )}
    </div>
  );
}
