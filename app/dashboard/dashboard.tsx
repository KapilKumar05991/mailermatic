import { auth } from "@/lib/auth"
import { Inbox, Zap, Mail, ArrowRight, Plus } from "lucide-react"
import Link from "next/link"

// ─────────────────────────────────────────────
// Stat card — shows a metric with a trend
// ─────────────────────────────────────────────
function StatCard({
  label,
  value,
  sub,
  accent = false,
}: {
  label: string
  value: string
  sub: string
  accent?: boolean
}) {
  return (
    <div
      className="card p-5 flex flex-col gap-3"
      style={
        accent
          ? {
              background: "var(--accent-muted)",
              border: "1px solid var(--accent-border)",
            }
          : {}
      }
    >
      <p
        className="text-xs font-medium"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </p>
      <p
        className="text-3xl font-semibold tracking-tight leading-none"
        style={{ color: accent ? "var(--accent)" : "var(--text-primary)" }}
      >
        {value}
      </p>
      <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
        {sub}
      </p>
    </div>
  )
}

// ─────────────────────────────────────────────
// Empty state card — used before Gmail is connected
// ─────────────────────────────────────────────
function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  actionHref,
  comingSoon = false,
}: {
  icon: React.ElementType
  title: string
  description: string
  action?: string
  actionHref?: string
  comingSoon?: boolean
}) {
  return (
    <div
      className="card p-8 flex flex-col items-center text-center gap-4"
      style={{ borderStyle: "dashed" }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: "var(--bg-elevated)" }}
      >
        <Icon size={18} style={{ color: "var(--text-tertiary)" }} />
      </div>
      <div className="space-y-1">
        <p
          className="text-sm font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          {title}
        </p>
        <p
          className="text-xs leading-relaxed max-w-xs"
          style={{ color: "var(--text-tertiary)" }}
        >
          {description}
        </p>
      </div>
      {comingSoon ? (
        <span
          className="badge"
          style={{
            background: "var(--bg-elevated)",
            color: "var(--text-tertiary)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          Coming in Phase 2
        </span>
      ) : action && actionHref ? (
        <Link
          href={actionHref}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
          style={{ background: "var(--accent)", color: "white" }}
        >
          <Plus size={12} />
          {action}
        </Link>
      ) : null}
    </div>
  )
}

// ─────────────────────────────────────────────
// Quick action card
// ─────────────────────────────────────────────
function QuickAction({
  icon: Icon,
  label,
  href,
  disabled = false,
}: {
  icon: React.ElementType
  label: string
  href: string
  disabled?: boolean
}) {
  const inner = (
    <div
      className="flex items-center justify-between px-4 py-3 rounded-lg transition-colors group"
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border-subtle)",
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      <div className="flex items-center gap-3">
        <Icon size={15} style={{ color: "var(--accent)" }} />
        <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {label}
        </span>
      </div>
      <ArrowRight
        size={13}
        style={{ color: "var(--text-tertiary)" }}
        className="group-hover:translate-x-0.5 transition-transform"
      />
    </div>
  )

  if (disabled) return inner
  return <Link href={href}>{inner}</Link>
}

export default async function DashboardPage() {
  const session = await auth()
  const firstName = session?.user?.name?.split(" ")[0] ?? "there"

  // Greeting based on time of day
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"

  return (
    <div className="flex flex-col min-h-full">
      {/* <Topbar
        title="Dashboard"
        description="Overview of your inbox and activity"
      /> */}

      <div className="flex-1 p-6 space-y-6 stagger">
        {/* Welcome header */}
        <div>
          <h2
            className="text-xl font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {greeting}, {firstName}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
            Connect your Gmail to get started with AI-powered email management.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard
            label="Unread emails"
            value="—"
            sub="Connect Gmail to sync"
            accent
          />
          <StatCard
            label="Emails this week"
            value="—"
            sub="No data yet"
          />
          <StatCard
            label="AI actions taken"
            value="0"
            sub="This month · Free plan: 50"
          />
          <StatCard
            label="Automations"
            value="0"
            sub="Free plan: 1 workflow"
          />
        </div>

        {/* Main two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left — inbox empty state */}
          <div className="lg:col-span-2 space-y-3">
            <p
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: "var(--text-tertiary)" }}
            >
              Inbox
            </p>
            <EmptyState
              icon={Inbox}
              title="Your inbox is empty"
              description="Connect your Gmail account to start syncing emails. MailerMatic will read, organise, and apply AI to your inbox automatically."
              comingSoon
            />
          </div>

          {/* Right — quick actions + getting started */}
          <div className="space-y-6">
            {/* Quick actions */}
            <div className="space-y-3">
              <p
                className="text-xs font-medium uppercase tracking-widest"
                style={{ color: "var(--text-tertiary)" }}
              >
                Quick actions
              </p>
              <div className="space-y-2">
                <QuickAction
                  icon={Inbox}
                  label="Connect Gmail"
                  href="/settings/gmail"
                  disabled
                />
                <QuickAction
                  icon={Zap}
                  label="Create automation"
                  href="/automations/new"
                  disabled
                />
                <QuickAction
                  icon={Mail}
                  label="New campaign"
                  href="/campaigns/new"
                  disabled
                />
              </div>
            </div>

            {/* Plan card */}
            <div
              className="card p-4 space-y-3"
              style={{
                background: "var(--accent-muted)",
                border: "1px solid var(--accent-border)",
              }}
            >
              <div className="flex items-center justify-between">
                <p
                  className="text-xs font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Free plan
                </p>
                <span
                  className="badge"
                  style={{
                    background: "var(--accent)",
                    color: "white",
                    fontSize: 10,
                  }}
                >
                  Current
                </span>
              </div>
              <div className="space-y-1.5">
                {[
                  "500 emails / month",
                  "50 AI actions / month",
                  "1 automation workflow",
                  "100 newsletter subscribers",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <div
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: "var(--accent)" }}
                    />
                    {item}
                  </div>
                ))}
              </div>
              <button
                className="w-full text-xs py-1.5 rounded-lg font-medium transition-colors"
                style={{ background: "var(--accent)", color: "white" }}
              >
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row — upcoming features */}
        <div className="space-y-3">
          <p
            className="text-xs font-medium uppercase tracking-widest"
            style={{ color: "var(--text-tertiary)" }}
          >
            Coming soon
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <EmptyState
              icon={Zap}
              title="Automations"
              description="Build trigger-based workflows that run on your inbox automatically."
              comingSoon
            />
            <EmptyState
              icon={Mail}
              title="Campaigns"
              description="Send newsletters and marketing emails to your subscriber list."
              comingSoon
            />
            <EmptyState
              icon={Inbox}
              title="AI reply drafts"
              description="Let AI draft context-aware replies. Review and send in one click."
              comingSoon
            />
          </div>
        </div>
      </div>
    </div>
  )
}