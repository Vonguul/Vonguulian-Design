import { Link } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";

// Google Play asks every app with accounts for a web page explaining how to delete one.
export default function DeleteAccount() {
  usePageMeta({
    title: "Delete your Vonguul app account - Vonguul",
    description: "How to delete your account in the Vonguul app, and what is deleted.",
  });
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <div className="bg-black py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white">Delete your Vonguul app account</h1>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8 text-lg leading-relaxed text-muted-foreground" data-testid="section-delete-account">
        <section>
          <h2 className="font-serif text-2xl font-bold mb-3 text-primary">In the app (fastest)</h2>
          <ol className="list-decimal list-inside space-y-1">
            <li>Open the Vonguul app and sign in.</li>
            <li>Tap <strong>You</strong> at the bottom right.</li>
            <li>Tap <strong>Delete account</strong>, then <strong>Delete forever</strong>.</li>
          </ol>
          <p className="mt-3">Your account is deleted straight away. This can't be undone.</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold mb-3 text-primary">If you can't use the app</h2>
          <p>
            Email us from the address you signed up with and ask us to delete your account. Use the contact details in
            our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>. We'll confirm when
            it's done, within 30 days at the latest.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold mb-3 text-primary">What is deleted</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Your login, email address and password</li>
            <li>Your profile: username, display name, bio, photo and settings</li>
            <li>The text of every chat message, comment and private message you wrote</li>
            <li>Your blocks, event replies and notifications</li>
          </ul>
          <p className="mt-3">
            Kept for community safety: copies of posts that moderators removed for breaking the rules, and reports, in the
            moderation log.
          </p>
        </section>
      </div>
    </div>
  );
}
