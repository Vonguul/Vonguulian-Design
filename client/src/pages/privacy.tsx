import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";

const h3 = "font-serif text-2xl font-bold mb-4 text-primary";
const h4 = "font-semibold text-primary mb-2";
const link = "text-primary hover:underline";

export default function Privacy() {
  useScrollMemory();
  usePageMeta({
    title: "Privacy Information - Vonguul apps",
    description: "Privacy Policies for the Vonguul app (accounts, community and messages) and The Alignment Zone (what stays on your device, ads and purchases), and your choices.",
  });

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <div className="bg-black dark:bg-black py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4" data-testid="text-page-title">
            Privacy Information
          </h1>
        </div>
      </div>

      <div className="py-24 px-4 bg-white dark:bg-black">
        <div className="max-w-4xl mx-auto space-y-12">
          <section id="vonguul-app" className="bg-primary/5 border border-primary/20 rounded-lg p-8" data-testid="section-vonguul-app-privacy">
            <h2 className="font-serif text-3xl font-bold mb-6 text-primary">
              Privacy Policy for the Vonguul app
            </h2>
            <p className="text-muted-foreground mb-4">Last updated: December 22, 2026</p>

            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                Vonguul ("we," "us," or "our") makes the Vonguul app (the "Vonguul App") for Android, iPhone and iPad. It
                has accounts, news from Vonguul, community chat rooms, private messages, events and a members directory.
                Everything in it follows one rule: do not impose yourself onto others without their consent. That rule
                shapes how we handle your information too.
              </p>

              <div>
                <h3 className={h3}>1. What we collect</h3>
                <ul className="list-disc list-inside mb-4 space-y-1">
                  <li><strong>Your email address and password</strong>, to create your account and sign you in. Your email is never shown to other people. Passwords are stored only in scrambled (hashed) form.</li>
                  <li><strong>Your profile:</strong> username, display name, and, if you add them, a short bio, a profile photo and the pillar that interests you.</li>
                  <li><strong>What you post:</strong> chat messages, comments, reactions, private messages, event replies and reports you send.</li>
                  <li><strong>Settings and safety records:</strong> who you've blocked, your privacy choices, that you confirmed you're 18 or older and accepted the community rules, and, if moderators act on your account, a record of what they did and why.</li>
                  <li><strong>Basic technical data:</strong> like any online service, our servers see your IP address and the time of each request, kept in short-lived server logs for security.</li>
                </ul>
                <p>We don't collect your location, contacts, browsing history, payment details or advertising identifiers.</p>
              </div>

              <div>
                <h3 className={h3}>2. Who can see what</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Other signed-in people can see your profile and what you post in community rooms and comments, unless one of you has blocked the other.</li>
                  <li>You appear in the members directory only if you leave that setting on.</li>
                  <li>Private messages are visible only to the people in the conversation. Moderators can't read them. If someone reports a private message, moderators see a copy of that one message.</li>
                  <li>Moderators can see reports, the moderation log and staff notes, and can remove posts that break the community rules.</li>
                </ul>
              </div>

              <div>
                <h3 className={h3}>3. Services we use</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Supabase</strong> hosts the database, accounts and profile photos (servers in the United States).</li>
                  <li><strong>An email delivery service</strong> sends your sign-up and password codes.</li>
                </ul>
                <p className="mt-2">They process information only to run the Vonguul App for us. The Vonguul App has no ads and no analytics, does not track you across other apps or websites, and we don't sell your information.</p>
              </div>

              <div>
                <h3 className={h3}>4. How long we keep it</h3>
                <p>
                  We keep your information while you have an account. When you delete your account, we delete your login,
                  profile, photo, blocks, event replies and notifications, and empty the text of every message and comment
                  you wrote. Copies of posts that moderators removed for breaking the rules, and reports, are kept in the
                  moderation log to keep the community safe.
                </p>
              </div>

              <div>
                <h3 className={h3}>5. Your choices</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Edit your profile, turn message requests off, or hide from the directory, at any time under You.</li>
                  <li>Block anyone. Blocking works both ways.</li>
                  <li>Delete your account in the app under You &gt; Delete account, or as described at <a href="/delete-account" className={link}>vonguul.com/delete-account</a>.</li>
                </ul>
              </div>

              <div>
                <h3 className={h3}>6. Age</h3>
                <p>The Vonguul App is for people 18 and older. If you believe someone under 18 has an account, contact us and we will remove it.</p>
              </div>

              <div>
                <h3 className={h3}>7. Changes and contact</h3>
                <p>
                  We will post any changes on this page and update the date above, and announce important changes in the
                  Vonguul App. Questions: use the contact details in section 7 of the policy below.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-primary/5 border border-primary/20 rounded-lg p-8" data-testid="section-app-privacy">
            <h2 className="font-serif text-3xl font-bold mb-6 text-primary">
              Privacy Policy for The Alignment Zone
            </h2>
            <p className="text-muted-foreground mb-4">Last updated: December 16, 2026</p>

            <div className="space-y-8 text-lg leading-relaxed text-muted-foreground">
              <p>
                Vonguul ("we," "us," or "our") makes The Alignment Zone (the "App"). The App runs on Android phones and
                tablets (from Google Play), on iPhone and iPad (from Apple's App Store and, during early access, Apple's
                TestFlight), and in a web browser.
              </p>
              <p>
                This policy explains what the App keeps, what leaves your device, and the choices you have. The short
                version: there is no account to create, your birth details and everything you enter stay on your device,
                ads come from Google, and purchases are handled by Google Play or Apple.
              </p>

              <div>
                <h3 className={h3}>1. What stays on your device</h3>
                <p className="mb-4">The App stores the following only on your device. We never receive a copy.</p>
                <ul className="list-disc list-inside mb-4 space-y-1">
                  <li>
                    Birth details you enter (date of birth, time of birth and the time zone of the birth location), for
                    yourself and for any other profiles you add. Please add another person's details only if they are
                    happy for you to do so.
                  </li>
                  <li>
                    What you enter while using the App, such as check-ins, calibration answers, log entries and your
                    answers to practice cards.
                  </li>
                  <li>Your progress and settings, such as levels, XP, energy, active boosts and sound settings.</li>
                  <li>Guided audio recordings you have played, kept so they play again without downloading.</li>
                </ul>
                <p>
                  Your Human Design chart and transits are calculated on your device. Because we hold no copy, we cannot
                  see, recover or delete this information for you. Deleting the App, or clearing its data, removes it.
                </p>
              </div>

              <div>
                <h3 className={h3}>2. What leaves your device</h3>

                <h4 className={h4}>A. Advertising (Google)</h4>
                <p className="mb-2">
                  The App shows ads from Google: Google Mobile Ads (AdMob) in the Android and iPhone/iPad apps, and Google
                  AdSense in the web version. To show, limit and measure ads and to prevent fraud, Google may collect
                  device identifiers, approximate location based on your IP address, ad interactions and diagnostic data.
                </p>
                <ul className="list-disc list-inside mb-2 space-y-1">
                  <li>
                    <strong>iPhone and iPad:</strong> the App does not ask for permission to track you and does not track
                    you across other companies' apps and websites. Because it never asks, iOS does not give Google your
                    device's advertising identifier.
                  </li>
                  <li>
                    <strong>Android:</strong> Google may use your device's advertising ID. You can reset or delete it in
                    your phone's settings (often under Settings &gt; Privacy &gt; Ads, or Settings &gt; Google &gt; Ads).
                  </li>
                </ul>
                <p className="mb-6">
                  How Google uses this information:{" "}
                  <a href="https://policies.google.com/technologies/partner-sites" className={link} target="_blank" rel="noopener noreferrer">
                    policies.google.com/technologies/partner-sites
                  </a>
                </p>

                <h4 className={h4}>B. Purchases</h4>
                <p className="mb-6">
                  In-app purchases are processed by Google Play on Android and by Apple's App Store on iPhone and iPad. In
                  the web version, payments are processed by Stripe. These companies handle your payment details; we never
                  receive them. They tell the App that a purchase went through so it can add what you bought.
                </p>

                <h4 className={h4}>C. Guided audio and update checks</h4>
                <p className="mb-6">
                  When you play a guided audio recording for the first time, or when the App checks whether a newer
                  version is available, it downloads a file from our website. Like any website, the server that sends the
                  file sees your IP address and basic device and browser details. We do not use these to identify you, and
                  nothing you have entered in the App is sent.
                </p>

                <h4 className={h4}>D. YouTube videos</h4>
                <p className="mb-6">
                  Videos in the Neural Lens play in YouTube's own player, so Google's privacy policy applies to that
                  playback.
                </p>

                <h4 className={h4}>E. Links you choose to open</h4>
                <p className="mb-6">
                  The App has links to vonguul.com, our Discord server, our social media accounts, a feedback form (Google
                  Forms) and ElevenLabs (an affiliate link: we may earn a commission if you sign up). Nothing is sent
                  unless you tap a link, and the other service's privacy policy then applies.
                </p>

                <h4 className={h4}>F. Reviews and reminders</h4>
                <p>
                  On Android, the App may show Google Play's own review window; any review you leave is handled by Google.
                  Practice reminders are scheduled on your device and do not go through any server.
                </p>
              </div>

              <div>
                <h3 className={h3}>3. What we don't do</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>We don't ask you to create an account, and we don't collect your name, email address or contacts.</li>
                  <li>We don't sell your information.</li>
                  <li>
                    We don't send anything you enter to an artificial intelligence (AI) service. The guided audio voices and
                    some sounds were made in advance with ElevenLabs' AI tools; playing them sends nothing about you to
                    ElevenLabs.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className={h3}>4. Children's privacy</h3>
                <p>
                  The App is not directed at children under 13, and we do not knowingly collect personal information from
                  them. Everything entered in the App stays on the device it was entered on. If you believe a child's
                  information has reached us, contact us and we will delete it.
                </p>
              </div>

              <div>
                <h3 className={h3}>5. Your choices</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Delete the App, or clear its data, to remove everything it has stored.</li>
                  <li>Reset or delete your advertising ID on Android in your phone's settings.</li>
                  <li>See or manage your purchases in your Google Play or Apple account.</li>
                </ul>
              </div>

              <div>
                <h3 className={h3}>6. Changes to this policy</h3>
                <p>
                  We may update this policy from time to time. We will post the new version on this page and change the
                  "Last updated" date. For important changes we will also add a note to the App's Updates section.
                </p>
              </div>

              <div>
                <h3 className={h3}>7. Contact us</h3>
                <p>If you have any questions about this Privacy Policy, please contact us:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>By email: <a href="mailto:offbahr@vonguul.com" className={link}>Offbahr@Vonguul.com</a></li>
                  <li>By visiting our website: <a href="https://vonguul.com" className={link}>vonguul.com</a></li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
