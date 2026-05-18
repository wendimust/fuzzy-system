import { Mail } from "lucide-react";
import { Button } from "./internalComponents/Button";

export default function App() {
  return (
    <>
      <ButtonShowcase />
    </>
  );
}

function ButtonShowcase() {
  const sizes = ["sm", "md", "lg"];
  const icon = <Mail className="h-4 w-4" />;

  return (
    <div className="p-8 space-y-10 bg-background text-foreground">
      {/* ── FILLED ─────────────────────────────────────────── */}
      <Section title="Filled — default shape">
        <Row label="Icon left">
          {sizes.map((s) => (
            <Button key={s} variant="filled" size={s} iconLeft={icon}
              tooltip="Send email">
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon right">
          {sizes.map((s) => (
            <Button key={s} variant="filled" size={s} iconRight={icon}
              tooltip="Send email">
              {s}
            </Button>
          ))}
        </Row>
        <Row label="No icon">
          {sizes.map((s) => (
            <Button key={s} variant="filled" size={s}>
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon only">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="filled"
              size={s}
              iconOnly
              iconLeft={icon}
              tooltip="Send email"
            />
          ))}
        </Row>
        <Row label="Disabled">
          {sizes.map((s) => (
            <Button key={s} variant="filled" size={s} iconLeft={icon}
              tooltip="Send email" disabled>
              {s}
            </Button>
          ))}
        </Row>
      </Section>

      {/* ── FILLED PILL ────────────────────────────────────── */}
      <Section title="Filled — pill shape">
        <Row label="Icon left">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="filled"
              shape="pill"
              size={s}
              iconLeft={icon}
              tooltip="Send email"
            >
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon right">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="filled"
              shape="pill"
              size={s}
              iconRight={icon}
              tooltip="Send email"
            >
              {s}
            </Button>
          ))}
        </Row>
        <Row label="No icon">
          {sizes.map((s) => (
            <Button key={s} variant="filled" shape="pill" size={s}>
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon only">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="filled"
              shape="pill"
              size={s}
              iconOnly
              iconLeft={icon}
              tooltip="Send email"
            />
          ))}
        </Row>
        <Row label="Disabled">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="filled"
              shape="pill"
              size={s}
              iconLeft={icon}
              tooltip="Send email"
              disabled
            >
              {s}
            </Button>
          ))}
        </Row>
      </Section>

      {/* ── OUTLINED ───────────────────────────────────────── */}
      <Section title="Outlined — default shape">
        <Row label="Icon left">
          {sizes.map((s) => (
            <Button key={s} variant="outlined" size={s} iconLeft={icon}
              tooltip="Send email">
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon right">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              size={s}
              iconRight={icon}
              tooltip="Send email"
            >
              {s}
            </Button>
          ))}
        </Row>
        <Row label="No icon">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              size={s}
              onClick={() => console.log("MEHHH")}
            >
              {s} M
            </Button>
          ))}
        </Row>
        <Row label="Icon only">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              size={s}
              iconOnly
              iconLeft={icon}
              tooltip="Send email"
            />
          ))}
        </Row>
        <Row label="Disabled">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              size={s}
              iconLeft={icon}
              tooltip="Send email"
              disabled
            >
              {s}
            </Button>
          ))}
        </Row>
      </Section>

      {/* ── OUTLINED PILL ──────────────────────────────────── */}
      <Section title="Outlined — pill shape">
        <Row label="Icon left">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              shape="pill"
              size={s}
              iconLeft={icon}
              tooltip="Send email"
            >
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon right">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              shape="pill"
              size={s}
              iconRight={icon}
              tooltip="Send email"
            >
              {s}
            </Button>
          ))}
        </Row>
        <Row label="No icon">
          {sizes.map((s) => (
            <Button key={s} variant="outlined" shape="pill" size={s}>
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon only">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              shape="pill"
              size={s}
              iconOnly
              iconLeft={icon}
              tooltip="Send email"
            />
          ))}
        </Row>
        <Row label="Disabled">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="outlined"
              shape="pill"
              size={s}
              iconLeft={icon}
              tooltip="Send email"
              disabled
            >
              {s}
            </Button>
          ))}
        </Row>
      </Section>

      {/* ── GHOST ──────────────────────────────────────────── */}
      <Section title="Ghost">
        <Row label="Icon left">
          {sizes.map((s) => (
            <Button key={s} variant="ghost" size={s} iconLeft={icon}
              tooltip="Send email">
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon right">
          {sizes.map((s) => (
            <Button key={s} variant="ghost" size={s} iconRight={icon}
              tooltip="Send email">
              {s}
            </Button>
          ))}
        </Row>
        <Row label="No icon">
          {sizes.map((s) => (
            <Button key={s} variant="ghost" size={s}>
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon only">
          {sizes.map((s) => (
            <Button
              key={s}
              variant="ghost"
              size={s}
              iconOnly
              iconLeft={icon}
              tooltip="Send email"
            />
          ))}
        </Row>
        <Row label="Disabled">
          {sizes.map((s) => (
            <Button key={s} variant="ghost" size={s} iconLeft={icon}
              tooltip="Send email" disabled>
              {s}
            </Button>
          ))}
        </Row>
      </Section>

      {/* ── LINK ───────────────────────────────────────────── */}
      <Section title="Link">
        <Row label="Icon left">
          {sizes.map((s) => (
            <Button key={s} variant="link" size={s} iconLeft={icon}
              tooltip="Send email">
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Icon right">
          {sizes.map((s) => (
            <Button key={s} variant="link" size={s} iconRight={icon}
              tooltip="Send email">
              {s}
            </Button>
          ))}
        </Row>
        <Row label="No icon">
          {sizes.map((s) => (
            <Button key={s} variant="link" size={s}>
              {s}
            </Button>
          ))}
        </Row>
        <Row label="Disabled">
          {sizes.map((s) => (
            <Button key={s} variant="link" size={s} iconLeft={icon}
              tooltip="Send email" disabled>
              {s}
            </Button>
          ))}
        </Row>
      </Section>

      {/* ── RESPONSIVE COLLAPSE (resize window to test) ────── */}
      <Section title="Responsive collapse — resize window below sm (640px) to see icon-only">
        <Row label="Filled">
          <Button
            variant="filled"
            size="md"
            iconLeft={icon}
            tooltip="Collapses on small"
          >
            Collapses on small
          </Button>
        </Row>
        <Row label="Outlined">
          <Button
            variant="outlined"
            size="md"
            iconLeft={icon}
            tooltip="Collapses on small"
          >
            Collapses on small
          </Button>
        </Row>
        <Row label="Icon right">
          <Button
            variant="filled"
            size="md"
            iconRight={icon}
            tooltip="Collapses on small"
          >
            Collapses on small
          </Button>
        </Row>
      </Section>
    </div>
  );
}

// ── Small layout helpers (local to this file) ──────────────

function Section({ title, children }) {
  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground border-b pb-2">
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-center gap-6">
      <span className="w-28 shrink-0 text-xs text-muted-foreground">
        {label}
      </span>
      <div className="flex items-center gap-3 flex-wrap">{children}</div>
    </div>
  );
}
