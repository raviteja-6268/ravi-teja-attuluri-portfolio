const LOG_LINES = [
  { status: "PASS", text: "test_pixel_fold_hinge_regression.py", time: "0.42s" },
  { status: "PASS", text: "test_camera_hdr_capture[Pixel_9_Pro]", time: "1.18s" },
  { status: "PASS", text: "test_ios_notification_sync.py", time: "0.87s" },
  { status: "RUN", text: "test_adb_flash_station_boot_check", time: "…" },
  { status: "PASS", text: "test_wifi_handoff_tablet_to_phone", time: "0.63s" },
  { status: "PASS", text: "test_api_auth_negative_payloads", time: "0.31s" },
  { status: "PASS", text: "regression_suite::android_build_214", time: "2.04s" },
  { status: "PASS", text: "test_appium_pom_login_flow[iOS_17]", time: "0.55s" },
];

function StatusChip({ status }) {
  const styles = {
    PASS: "text-signal-pass border-signal-pass/40 bg-signal-pass/10",
    RUN: "text-signal-warn border-signal-warn/40 bg-signal-warn/10",
    FAIL: "text-signal-fail border-signal-fail/40 bg-signal-fail/10",
  };
  return (
    <span
      className={`inline-block w-14 shrink-0 rounded border px-1.5 py-0.5 text-center text-[10px] font-semibold tracking-wider ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function TerminalConsole() {
  const doubled = [...LOG_LINES, ...LOG_LINES];

  return (
    <div className="relative overflow-hidden rounded-lg border border-base-border bg-base-surface shadow-[0_0_0_1px_rgba(79,209,197,0.05)]">
      <div className="flex items-center justify-between border-b border-base-border bg-base-surface2 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-signal-fail/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal-warn/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal-pass/70" />
        </div>
        <span className="font-mono text-[11px] text-ink-faint">
          pixel-regression — jenkins-ci
        </span>
      </div>

      <div className="relative h-72 overflow-hidden px-4 py-3 font-mono text-[12px] leading-6">
        <div className="animate-scrollLog">
          {doubled.map((line, i) => (
            <div
              key={i}
              className="flex items-center gap-3 border-b border-base-border/50 py-1.5 first:pt-0"
            >
              <StatusChip status={line.status} />
              <span className="truncate text-ink-muted">{line.text}</span>
              <span className="ml-auto shrink-0 text-ink-faint">{line.time}</span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-base-surface to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-base-surface to-transparent" />
      </div>

      <div className="flex items-center justify-between border-t border-base-border bg-base-surface2 px-4 py-2.5 font-mono text-[11px] text-ink-faint">
        <span>
          <span className="text-signal-pass">200+</span> scenarios automated
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-pass animate-blink" />
          build stable
        </span>
      </div>
    </div>
  );
}
