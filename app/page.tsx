import Link from "next/link";


export default function Home() {
  return (
     <div>
        <h1>this is my new home page</h1>
        <Link href="/about">about</Link>
        <Link href="/contactpage">contactpage</Link>
        <Link href="/">Home</Link>
     </div>
  );
}
