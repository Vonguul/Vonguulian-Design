import { useRef, useState } from "react";

/**
 * Hidden "honeypot" field plus a time check for email signup forms.
 *
 * People never see or fill the hidden field, and they take more than a couple
 * of seconds to type an email. Bots tend to fill every field or submit
 * instantly. The server (api/subscribe.ts) quietly drops those signups.
 */
export function useBotTrap() {
  const startedAt = useRef(Date.now());
  const [trap, setTrap] = useState("");

  const field = (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
    >
      <label>
        Leave this field empty
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </label>
    </div>
  );

  const trapFields = () => ({
    company_website: trap,
    elapsed_ms: Date.now() - startedAt.current,
  });

  return { field, trapFields };
}
