import { useEffect, useState } from "react";

const STORAGE_KEY = "nuvoryn_cookie_consent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined") return;

    const consent = window.localStorage.getItem(STORAGE_KEY);
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "rejected") => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  const handleClose = () => {
    setVisible(false);
  };

  if (!mounted || !visible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 w-full max-w-[420px] px-4 sm:px-0">
      <div className="relative rounded-[2rem] border border-[#8EB69B]/15 bg-[#0b231f]/95 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-md">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 text-[#D9E5DD]/70 transition hover:text-white"
          aria-label="Close cookies banner"
        >
          ✕
        </button>

        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold text-white">We use cookies</h2>
            <p className="mt-2 text-sm leading-6 text-[#D9E5DD]/80">
              We use cookies to improve your experience. You can accept or reject cookies here. If you close this banner without choosing, it will appear again on refresh.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="w-full rounded-full bg-[#A3E635] px-6 py-3 text-sm font-semibold text-[#051F20] transition hover:bg-[#C7ED88]"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="w-full rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Reject All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
