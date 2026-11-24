import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 112,
          background: "linear-gradient(145deg, #7049e8 0%, #4f46c9 52%, #1689b8 100%)"
        }}
      >
        <svg width="390" height="390" viewBox="0 0 512 512" fill="none">
          <path d="M256 172C207 134 143 125 91 145V369C148 349 207 358 256 395V172Z" fill="#fff" fillOpacity="0.98" />
          <path d="M256 172C305 134 369 125 421 145V369C364 349 305 358 256 395V172Z" fill="#fff" fillOpacity="0.82" />
          <path d="M256 173V395" stroke="#6546d7" strokeWidth="16" strokeLinecap="round" />
          <path d="M119 190C157 180 194 187 222 202M119 235C157 225 194 232 222 247M119 280C157 270 194 277 222 292" stroke="#9b83ef" strokeWidth="12" strokeLinecap="round" />
          <path d="M293 202C321 187 358 180 396 190M293 247C321 232 358 225 396 235M293 292C321 277 358 270 396 280" stroke="#9b83ef" strokeWidth="12" strokeLinecap="round" />
          <path d="M256 104L274 132L307 139L284 163L288 196L256 181L224 196L228 163L205 139L238 132L256 104Z" fill="#fbd46b" />
        </svg>
      </div>
    ),
    { width: 512, height: 512 }
  );
}
