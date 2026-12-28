
import { ShieldCheck } from "lucide-react";

export default function PageHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">

        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck
              size={26}
              aria-hidden="true"
            />
          </div>

          <div>
            <span className="brand-name">
              FileSure
            </span>

            <span className="brand-tagline">
              Company Intelligence
            </span>
          </div>
        </div>

        <span className="header-directory">
          Company directory
        </span>

      </div>
    </header>
  );
}
