import Link from "next/link";

const FooterNav = () => {
  return (
    <nav>
      <ul className="flex flex-col sm:flex-row gap-4">
        <li>
          <Link href="/" className="hover:underline decoration-dotted">Home</Link>
        </li>
        <li>
          <Link href="/features" className="hover:underline decoration-dotted">Features</Link>
        </li>
        <li>
          <Link href="/about" className="hover:underline decoration-dotted">About</Link>
        </li>
      </ul>
    </nav>
  );
};

export default FooterNav;