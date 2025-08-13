import Link from "next/link";

export default function NavBarFac() {
  return (
    <nav>
      <div className="flex justify-center gap-4 bg-green-500 py-5">
        <Link className="hover:font-bold" href='/faculty/artandsci'>ArtSci</Link>
        <Link className="hover:font-bold" href='/faculty/business'>Business</Link>
        <Link className="hover:font-bold" href='/faculty/engineer'>Engineer</Link>
        <Link className="hover:font-bold" href='/faculty/law'>Law</Link>
      </div>
    </nav>
  )
}
