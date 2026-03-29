import Link from "next/link";

export default function Footer() {
  const links = ["GitHub", "LinkedIn", "Twitter", "Email"];

  return (
    <footer className="mt-20 py-20 bg-black border-t border-white/5 flex flex-col items-center gap-8 w-full">
      <div className="flex gap-12 flex-wrap justify-center">
        {links.map((link) => (
          <Link
            key={link}
            href="#"
            className="text-gray-600 hover:text-primary transition-colors font-headline text-[10px] uppercase tracking-widest duration-500 hover:tracking-[0.2em]"
          >
            {link}
          </Link>
        ))}
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="text-white font-bold font-headline tracking-widest text-lg uppercase">
          MAFROOK
        </div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-gray-500">
          © 2024 Mafrook. Carved from the Void.
        </p>
      </div>
    </footer>
  );
}
