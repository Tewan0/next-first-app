import Link from "next/link";

export default function NavBarMain() {
  return (
    <nav>
        <div className="flex justify-center gap-4 bg-gray-500 py-5">
            <Link className="hover:text-white" href={'/'}>Home</Link>
            <Link className="hover:text-white" href={'/about'}>ABOUT</Link>
            <Link className="hover:text-white" href={'/contact'}>CONTACT</Link>
            <Link className="hover:text-white" href={'/faculty/artandsci'}>ArtsANDSci</Link>
        </div>
    </nav>
  )
}
