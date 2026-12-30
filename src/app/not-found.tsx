import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="konten" className="not-found">
      <div className="container-x not-found-inner">
        <span className="label-mono">404 — Not found</span>
        <h1 className="display-1">
          This page
          <br />
          <em className="serif-it tone-blue">doesn&apos;t exist.</em>
        </h1>
        <p className="lead">
          The link may be outdated, or the page moved. Head back home and pick
          up from there.
        </p>
        <Link className="btn-ivory" href="/">
          <span className="btn-ivory-chip" aria-hidden="true">
            <ArrowLeft size={15} />
          </span>
          <span>Back to home</span>
        </Link>
      </div>
    </main>
  );
}
