import { FiGitBranch } from "react-icons/fi";
import LocalTime from "../ui/LocalTime";

/**
 * Footer styled as an editor status bar: branch, availability, local time and copyright.
 */
export default function Footer() {
  return (
    <footer className="!border-t !border-line-strong !bg-panel">
      <div className="!mx-auto !flex !min-h-11 !w-full !max-w-[1200px] !flex-wrap !items-center !justify-between !gap-x-7 !gap-y-2 !px-5 !pb-20 !pt-3 !font-mono !text-[12.5px] !text-subtle sm:!px-8 sm:!pb-3 lg:!px-12">
        <span className="!flex !items-center !gap-5">
          <span className="!flex !items-center !gap-2 !text-accent">
            <FiGitBranch aria-hidden="true" />
            main
          </span>
          <span className="!flex !items-center !gap-2">
            <span className="live-dot" aria-hidden="true" />
            Disponible
          </span>
        </span>
        <LocalTime />
        <span>© {new Date().getFullYear()} Tsilavina Henintsoa Andriamahafaly</span>
      </div>
    </footer>
  );
}
