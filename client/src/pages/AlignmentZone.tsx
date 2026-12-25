import { Link } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import { Button } from "@/components/ui/button";
import { ExternalLink, Smartphone, Zap, Database, Users, Lock } from "lucide-react";
import NewsletterSection from "@/components/NewsletterSection";

// The site's own install link. The referrer tags installs from this page in Play Console's acquisition report.
const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.alignment.zone&referrer=utm_source%3Dvonguul.com%26utm_medium%3Dwebsite%26utm_campaign%3Dapp-page";

const MEDIA = "/media/alignment-zone";

// Screens from the owner's marketing set. Every chart shown belongs to a fictional sample person.
const SCREENS = [
  { file: "az-id-card.webp", title: "Your ID card", text: "Type, strategy, authority and profile at a glance." },
  { file: "az-flux-feedback.webp", title: "Real-life choices", text: "Practice cards matched to your chart, with feedback on every answer." },
  { file: "az-guided-audio.webp", title: "Guided audio", text: "Tap the headphones and a practice card is read aloud." },
  { file: "az-stories.webp", title: "Stories", text: "Story chapters that remember the choices you made." },
  { file: "az-technograph.webp", title: "The TechnoGraph", text: "Your chart as living artwork, with planetary and stats views." },
  { file: "az-sound-choices.webp", title: "Sound your way", text: "Sound effects, ambience and guided audio, each on or off." },
];

export default function AlignmentZone() {
  useScrollMemory();
  usePageMeta({
    title: "Human Design App: See Your Chart, Then Practice It | The Alignment Zone",
    description:
      "Enter your birth details to see your Human Design chart, then practice with real-life choice cards made for it, with feedback on every answer. Free on Google Play. Early access on iPhone and iPad.",
  });

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <div className="bg-black dark:bg-black py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4" data-testid="text-page-title">
            The Alignment Zone
          </h1>
          <p className="text-xl text-white/80 mb-8">A cyber-mystic journey into self-discovery</p>
          <a
            href={PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="rounded-full px-10 py-6 text-lg gap-2"
              data-testid="button-play-store"
            >
              <Smartphone className="w-5 h-5" />
              Get it on Google Play
              <ExternalLink className="w-4 h-4" />
            </Button>
          </a>
          <p className="text-sm text-white/60 mt-4" data-testid="text-play-note">
            Free to install. Contains ads and optional in-app purchases.
          </p>
          <p className="text-white/80 mt-6" data-testid="text-iphone-early-access">
            On iPhone or iPad?{" "}
            <Link href="/iphone" className="underline text-primary hover:text-white" data-testid="link-iphone-early-access">
              Get early access through TestFlight
            </Link>
          </p>
          <p className="text-white/70 mt-3 text-sm" data-testid="text-gates-link">
            New to the gates?{" "}
            <Link href="/gates" className="underline hover:text-white" data-testid="link-gates">
              Read all 64 Human Design gates in plain words
            </Link>
            , or{" "}
            <Link href="/channels" className="underline hover:text-white" data-testid="link-channels">
              the 36 channels
            </Link>
          </p>
        </div>
      </div>

      <div className="bg-black pb-16 px-4" data-testid="section-app-showcase">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-white text-center mb-6">See it in action</h2>
          <video
            className="w-full rounded-xl border border-white/10 bg-black"
            src={`${MEDIA}/alignment-zone-overview.mp4`}
            poster={`${MEDIA}/alignment-zone-overview-poster.jpg`}
            controls
            playsInline
            preload="none"
            data-testid="video-app-overview"
          >
            Your browser can't play this video.
          </video>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-10">
            {SCREENS.map((s) => (
              <figure
                key={s.file}
                className="rounded-xl overflow-hidden border border-white/10 bg-white/5"
                data-testid={`figure-screen-${s.file.replace(".webp", "")}`}
              >
                <img
                  src={`${MEDIA}/${s.file}`}
                  alt={`The Alignment Zone app screen: ${s.title}`}
                  width={720}
                  height={900}
                  loading="lazy"
                  className="w-full h-auto"
                />
                <figcaption className="p-3 md:p-4">
                  <span className="block font-semibold text-white">{s.title}</span>
                  <span className="block text-sm text-white/70">{s.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="text-xs text-white/50 text-center mt-6">
            Charts shown belong to a fictional sample person.
          </p>
        </div>
      </div>
      <div className="py-24 px-4 bg-white dark:bg-black">
        <div className="max-w-4xl mx-auto space-y-12">
          <section data-testid="section-release">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Latest Release</span>
            </div>
            
            <h2 className="font-serif text-3xl font-bold mb-2 text-primary">Version 7: Signal Restored</h2>
            <p className="text-muted-foreground mb-8">
              <a
                href="/transmissions/signal-restored-the-alignment-zone-version-7"
                className="underline underline-offset-4 hover:text-primary"
                data-testid="link-release-notes"
              >
                Read or listen to the release notes
              </a>
            </p>
            
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground mb-8">
              <p>
                Welcome to The Alignment Zone. The wait is over. The ultimate interface for Human Design education has officially launched. We have gamified the mechanics of your existence, turning self-discovery into an immersive, neon-soaked RPG where you are the main character.
              </p>
              <p className="text-xl font-semibold text-primary">
                Stop reading about your design. Start living it.
              </p>
            </div>

            <h3 className="font-serif text-2xl font-bold mb-6 text-primary">Feature Highlights</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white dark:bg-card border border-black/10 dark:border-white/10 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Users className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-primary">Identity Initialization</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Precision Calculation with Swiss Ephemeris engine</li>
                  <li>Interactive TechnoBodyGraph - neon-glowing map of your genetic code</li>
                  <li>Deep Analysis: Type, Strategy, Authority, Profile, Variable Vectors</li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-card border border-black/10 dark:border-white/10 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-primary">The Dashboard (Your HUD)</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Energy & XP System - manage daily "Energy Battery"</li>
                  <li>Alignment Index - real-time tracker of personal growth</li>
                  <li>Internal Signals - visual reminders of your Signature</li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-card border border-black/10 dark:border-white/10 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Smartphone className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-primary">The Flux Feed</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Procedural Scenarios tailored to your Open Centers</li>
                  <li>Make decisions based on Strategy & Authority</li>
                  <li>Learn to spot conditioning in real-time</li>
                </ul>
              </div>
              
              <div className="bg-white dark:bg-card border border-black/10 dark:border-white/10 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Database className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-primary">The Grimoire (Database)</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Massive searchable encyclopedia of Human Design</li>
                  <li>Gates, Channels, Profiles, Authorities</li>
                  <li>"Host Match" badges for personalized relevance</li>
                </ul>
              </div>
            </div>

            <div className="bg-white dark:bg-card border border-black/10 dark:border-white/10 rounded-lg p-6 mb-8">
              <h4 className="font-semibold text-primary mb-3">Real-Time Telemetry</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Interference Scanner:</strong> Monitor global planetary transits live</li>
                <li><strong>Moon Pulse:</strong> Live countdown to next Lunar Gate shift</li>
                <li><strong>Cusp Warnings:</strong> Visual alerts when planets drift between gates</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-card border border-black/10 dark:border-white/10 rounded-lg p-6 mb-8">
              <h4 className="font-semibold text-primary mb-3">Network & Connection</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Profile Manager:</strong> Save friends/family and switch between charts</li>
                <li><strong>QR Code Exchange:</strong> Scan to instantly add neural codes</li>
                <li><strong>Neural Lens:</strong> Analyze external content through deconditioning lens</li>
              </ul>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-3 mb-3">
                <Lock className="w-6 h-6 text-primary" />
                <h4 className="font-semibold text-primary">CLASSIFIED: Level 12+ Clearance</h4>
              </div>
              <p className="text-muted-foreground mb-4">"The Holographic Core" - For the most dedicated operatives.</p>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>The Deep Dive:</strong> Access your Golden Path (Activation, Venus, Star Pearl sequences)</li>
                <li><strong>XP Drain:</strong> High-frequency data consumes XP every second</li>
                <li><strong>Cyber Tribes:</strong> Discover your codon ring affiliation</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-card border border-black/10 dark:border-white/10 rounded-lg p-6">
              <h4 className="font-semibold text-primary mb-3">System Specs</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><strong>Engine:</strong> Hybrid React/Capacitor Architecture</li>
                <li><strong>Visuals:</strong> Orbitron/Space Mono typography with void-black OLED optimization</li>
                <li><strong>Sync:</strong> Local storage persistence</li>
                <li><strong>Status:</strong> Live on Google Play. Early access on iPhone and iPad through TestFlight.</li>
              </ul>
            </div>
          </section>

          <section className="text-center py-8 border-t border-black/10 dark:border-white/10">
            <p className="text-xl text-muted-foreground mb-8">
              Ready to initialize? See you in the Zone, Passenger.
            </p>
            <div className="flex justify-center">
              <a 
                href="https://vonguul.gumroad.com/l/lygtv" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  size="lg" 
                  className="rounded-full px-10 py-6 text-lg"
                  data-testid="button-choose-tier"
                >
                  Choose a Tier
                </Button>
              </a>
            </div>
          </section>

          <section id="newsletter" data-testid="section-newsletter-wrapper">
            <NewsletterSection />
          </section>
        </div>
      </div>
    </div>
  );
}
