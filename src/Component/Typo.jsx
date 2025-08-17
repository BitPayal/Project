// Typo.jsx
export default function Typo() {
  return (
    <div className="space-y-6">
      {/* H1 */}
      <div>
        <h1 className="font-semibold text-[48px] leading-[58px]">H1. Headline</h1>
        <p className="text-gray-600 text-sm">Weight: Semi Bold | Size: 48 | Line: 58 | Spacing: 0</p>
      </div>

      {/* Subtitle */}
      <div>
        <h3 className="font-semibold text-[18px] leading-[28px]">S1. Subtitle</h3>
        <p className="text-gray-600 text-sm">Weight: Semi Bold | Size: 18 | Line: 28 | Spacing: 0</p>
      </div>

      {/* Body */}
      <div>
        <p className="text-[16px] leading-[24px] font-normal">B1. Body</p>
        <p className="text-gray-600 text-sm">Weight: Regular | Size: 16 | Line: 24 | Spacing: 0</p>
      </div>

      {/* Caption */}
      <div>
        <p className="text-[12px] leading-[16px] font-normal">C1. Caption</p>
        <p className="text-gray-600 text-sm">Weight: Regular | Size: 12 | Line: 16 | Spacing: 0</p>
      </div>

      {/* Label */}
      <div>
        <span className="text-[12px] leading-[16px] font-medium uppercase">Label</span>
        <p className="text-gray-600 text-sm">Weight: Medium | Size: 12 | Line: 16 | Spacing: 0</p>
      </div>
    </div>
  );
}
