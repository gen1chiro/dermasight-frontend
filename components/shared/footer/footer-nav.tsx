import Link from "next/link";

const FooterNav = () => {
  return (
    <nav>
      <ul className="flex flex-col sm:flex-row gap-4">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/features">Features</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
      </ul>
    </nav>
  );
};

export default FooterNav;