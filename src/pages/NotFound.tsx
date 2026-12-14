import { Link } from "react-router-dom";
import { Page } from "../App";
export default function NotFound() {
  return (
    <Page title="Not found">
      <section className="sec top nf"><p className="mono">[ ERROR 404 ]</p><h1 className="page-title glitch" data-text="Lost in space">Lost in space</h1><p>This page doesn't exist — but plenty of good work does.</p><Link to="/work" className="btn-big">See the work →</Link></section>
    </Page>
  );
}
