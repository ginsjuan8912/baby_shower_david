"use client";

const formatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

export default function PriceRangeSlider({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
}) {
  const [low, high] = value;

  function handleLow(next: number) {
    onChange([Math.min(next, high), high]);
  }

  function handleHigh(next: number) {
    onChange([low, Math.max(next, low)]);
  }

  return (
    <div>
      <div className="flex justify-between font-body text-xs text-bs-navy/70 mb-2">
        <span>{formatter.format(low)}</span>
        <span>{formatter.format(high)}</span>
      </div>
      <div className="relative h-6">
        <div className="absolute top-1/2 -translate-y-1/2 w-full h-1.5 rounded-full bg-bs-navy/15" />
        <div
          className="absolute top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-bs-gold"
          style={{
            left: `${((low - min) / (max - min || 1)) * 100}%`,
            right: `${100 - ((high - min) / (max - min || 1)) * 100}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={low}
          onChange={(e) => handleLow(Number(e.target.value))}
          className="absolute w-full top-1/2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-bs-navy [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-bs-navy [&::-moz-range-thumb]:border-0"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={high}
          onChange={(e) => handleHigh(Number(e.target.value))}
          className="absolute w-full top-1/2 -translate-y-1/2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-bs-gold [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-bs-gold [&::-moz-range-thumb]:border-0"
        />
      </div>
    </div>
  );
}
