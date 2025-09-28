"use client";

export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {/* soft base wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-50 via-white to-cyan-50" />
      {/* playful radial highlights */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `
            radial-gradient(600px 320px at 15% 8%, rgba(236, 72, 153, .18), transparent 60%),
            radial-gradient(520px 320px at 85% 14%, rgba(59, 130, 246, .16), transparent 60%),
            radial-gradient(720px 420px at 50% 92%, rgba(234, 179, 8, .16), transparent 65%)
          `,
        }}
      />
    </div>
  );
}