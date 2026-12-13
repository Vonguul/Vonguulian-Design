import { Link } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import { Button } from "@/components/ui/button";
import { ExternalLink, Smartphone } from "lucide-react";

// Early access for iPhone and iPad runs through Apple's TestFlight until the App Store release.
// Threads cuts testflight.apple.com links short (it reads ".apple" as the end of the address),
// so social posts link here instead.
export const TESTFLIGHT_URL = "https://testflight.apple.com/join/HwBgDWGa";
const TESTFLIGHT_APP_URL = "https://apps.apple.com/app/testflight/id899247664";
const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.alignment.zone&referrer=utm_source%3Dvonguul.com%26utm_medium%3Dwebsite%26utm_campaign%3Diphone-page";

export default function IPhone() {
  useScrollMemory();
  usePageMeta({
    title: "The Alignment Zone on iPhone and iPad: Early Access - Vonguul",
    description:
      "Early access to The Alignment Zone on iPhone and iPad is open through Apple's TestFlight. Two steps: install TestFlight, then join.",
  });

  const step = "bg-white/5 border border-white/10 rounded-lg p-6 text-left";

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-center" data-testid="text-page-title">
          The Alignment Zone on iPhone and iPad
        </h1>
        <p className="text-lg text-white/80 mb-10 text-center">
          Early access is open through Apple's TestFlight while the App Store release is on its way.
        </p>

        <ol className="space-y-6">
          <li className={step} data-testid="step-testflight">
            <h2 className="font-semibold text-xl mb-2">1. Install TestFlight</h2>
            <p className="text-white/70 mb-4">
              TestFlight is Apple's free app for early-access versions of apps.
            </p>
            <a href={TESTFLIGHT_APP_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="rounded-full gap-2" data-testid="button-get-testflight">
                Get TestFlight on the App Store
                <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
          </li>

          <li className={step} data-testid="step-join">
            <h2 className="font-semibold text-xl mb-2">2. Join The Alignment Zone</h2>
            <p className="text-white/70 mb-4">
              Open this on your iPhone or iPad, then tap Accept and Install in TestFlight.
            </p>
            <a href={TESTFLIGHT_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full px-8 gap-2" data-testid="button-join-testflight">
                <Smartphone className="w-5 h-5" />
                Join the early access
                <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
          </li>
        </ol>

        <div className="mt-10 space-y-3 text-sm text-white/60">
          <p data-testid="text-desktop-note">
            On a computer? Open <strong className="text-white/80">vonguul.com/iphone</strong> on your iPhone or iPad.
          </p>
          <p>
            Early-access versions update through TestFlight. Purchases made in a TestFlight version are test
            purchases: you aren't charged, and they don't carry over to the App Store version.
          </p>
          <p>
            On Android?{" "}
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-white" data-testid="link-play-store">
              Get it on Google Play
            </a>
            . Want to see it first?{" "}
            <Link href="/app" className="underline hover:text-white" data-testid="link-app-page">
              Watch the tour
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
