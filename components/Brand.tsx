import Link from "next/link";

export default function Brand({
  href = "/home",
  sizeClass = "text-[34px]",
}: {
  href?: string;
  sizeClass?: string;
}) {
  return (
    <Link href={href} className={`${sizeClass} font-medium tracking-wide`}>
      <span className="text-white">HNV</span>
      <span className="text-amber-400">Search</span>
    </Link>
  );
}
