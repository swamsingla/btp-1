import { SparklesIcon } from './Icons';

// Peach rounded square with a spark.
export default function Logo({ size = 32 }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-peach to-peach-deep text-ink"
      style={{ width: size, height: size }}
    >
      <SparklesIcon className="h-[55%] w-[55%]" />
    </span>
  );
}
