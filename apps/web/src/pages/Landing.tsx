import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Terminal,
  BookOpen,
  GitBranch,
  Command,
  Folder,
} from "lucide-react";
import Brand from "../components/Brand";
import ThemeToggle from "../components/ThemeToggle";
export default function Landing() {
  return (
    <div className="landing">
      <header>
        <Brand />
        <nav>
          <a href="#workflow">How it works</a>
          <Link to="/app/learn">Explore lessons</Link>
        </nav>
        <div>
          <ThemeToggle />
          <Link className="text-button" to="/login">
            Log in
          </Link>
          <Link className="primary button" to="/register">
            Create account <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>
      <main>
        <section className="hero">
          <div>
            <h1>
              Understand as you build.
              <br />
              <span>Verify migration compatibility.</span>
            </h1>
            <p>
              Use Codex in your local repository, learn the technologies in your
              code, and test service versions before planning an upgrade.
            </p>
            <div className="hero-actions">
              <Link className="primary button" to="/register">
                Create account <ArrowRight size={18} />
              </Link>
              <a className="text-button" href="#workflow">
                View features <ArrowRight size={16} />
              </a>
            </div>
            <p className="hero-note">
              Connect a repository, or try the included Checkout and Pricing
              example.
            </p>
          </div>
          <div className="hero-aside" aria-hidden="true">
            <div className="mechanism">
              <div className="mechanism-core">
                <Command size={52} />
              </div>
              <div className="mechanism-node node-code">
                <Terminal />
                Build
              </div>
              <div className="mechanism-node node-learn">
                <BookOpen />
                Understand
              </div>
              <div className="mechanism-node node-test">
                <GitBranch />
                Verify
              </div>
            </div>
          </div>
        </section>
        <section
          className="product-preview"
          aria-label="Illustrative workspace preview"
        >
          <div className="preview-sidebar">
            <Brand />
            <span className="muted">WORKSPACE PREVIEW</span>
            <div className="preview-project">
              <Folder size={16} /> checkout-service
            </div>
            <span>
              <Terminal size={15} /> Chat
            </span>
            <span className="active">
              <BookOpen size={15} /> Learn
            </span>
            <span>
              <GitBranch size={15} /> Compatibility
            </span>
            <div className="preview-bottom">
              <span className="status-dot" /> Local development
            </div>
          </div>
          <div className="preview-main">
            <div className="preview-top">
              checkout-service <span>/</span> Learn{" "}
              <span className="preview-local">Curated lesson</span>
            </div>
            <div className="preview-content">
              <div>
                <p className="muted">JavaScript lesson preview</p>
                <h2>Array transformations</h2>
                <p>See how JavaScript transforms a list, one item at a time.</p>
                <Link to="/app/learn" className="text-link">
                  Explore the lessons <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="code-preview">
                <div>array.map()</div>
                <pre>
                  <span className="code-muted">
                    // Transform each price into a new value
                  </span>
                  {"\n"}const prices = [10, 20, 30];{"\n\n"}prices.map(price
                  =&gt; price * 2);{"\n\n"}
                  <span className="code-result">→ [20, 40, 60]</span>
                </pre>
              </div>
            </div>
          </div>
        </section>
        <section className="workflow" id="workflow">
          <h2>Workspace features</h2>
          <div>
            <article>
              <Terminal />
              <h3>Coding chat</h3>
              <p>
                Ask Codex about your repository or request code changes. Review
                execution activity and Git diffs in a persistent project
                conversation.
              </p>
            </article>
            <article>
              <BookOpen />
              <h3>Interactive lessons</h3>
              <p>
                Read technology definitions, work through examples, and check
                your understanding. Lessons stay available while coding tasks
                run.
              </p>
            </article>
            <article>
              <GitBranch />
              <h3>Compatibility tests</h3>
              <p>
                Run the included HTTP services across versions. Compare recorded
                results and calculate an upgrade path from passing combinations.
              </p>
            </article>
          </div>
        </section>
      </main>
      <footer>
        <Brand />
        <span>Local development workspace</span>
        <Link to="/app/setup">
          Check local setup <ArrowUpRight size={14} />
        </Link>
      </footer>
    </div>
  );
}
