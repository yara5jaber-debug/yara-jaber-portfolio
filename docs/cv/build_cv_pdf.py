"""Generate a single-page, selectable-text ATS PDF for Yara Hamed Jaber."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_PDF = ROOT / "public" / "files" / "Yara-Hamed-Jaber-CV.pdf"

PAGE_W = 612.0  # US Letter width (pt)
PAGE_H = 792.0  # US Letter height (pt)
MARGIN_X = 44.0
CONTENT_W = PAGE_W - 2 * MARGIN_X

# Brand accents matching portfolio palette (#2D1C18 Dark Cocoa, #70152F Berry Wine)
DARK_COCOA = (0.176, 0.110, 0.094)
BERRY_WINE = (0.439, 0.082, 0.184)
CHARCOAL = (0.12, 0.12, 0.12)
MUTED = (0.35, 0.35, 0.35)
RULE_GRAY = (0.78, 0.78, 0.78)


def esc(text: str) -> str:
    return (
        text.replace("\u2013", "-")
        .replace("\u2014", "--")
        .replace("\\", "\\\\")
        .replace("(", "\\(")
        .replace(")", "\\)")
    )


def approx_width(text: str, size: float, bold: bool = False) -> float:
    factor = 0.54 if bold else 0.50
    return len(text) * size * factor


def wrap_text(text: str, max_width: float, size: float, bold: bool = False) -> list[str]:
    words = text.split()
    lines: list[str] = []
    cur: list[str] = []
    for w in words:
        trial = " ".join([*cur, w])
        if cur and approx_width(trial, size, bold) > max_width:
            lines.append(" ".join(cur))
            cur = [w]
        else:
            cur.append(w)
    if cur:
        lines.append(" ".join(cur))
    return lines


class PdfBuilder:
    def __init__(self) -> None:
        self.cmds: list[str] = []
        self.y = PAGE_H - 42.0

    def draw_text(
        self,
        text: str,
        x: float,
        y: float,
        size: float,
        font: str = "F1",
        color: tuple[float, float, float] = CHARCOAL,
    ) -> None:
        r, g, b = color
        self.cmds.append(
            f"BT /{font} {size:.2f} Tf {r:.3f} {g:.3f} {b:.3f} rg 1 0 0 1 {x:.2f} {y:.2f} Tm ({esc(text)}) Tj ET"
        )

    def draw_centered(
        self,
        text: str,
        y: float,
        size: float,
        font: str = "F1",
        color: tuple[float, float, float] = CHARCOAL,
    ) -> None:
        w = approx_width(text, size, bold=(font == "F2"))
        x = max(MARGIN_X, (PAGE_W - w) / 2.0)
        self.draw_text(text, x, y, size, font=font, color=color)

    def draw_line(
        self,
        x1: float,
        y1: float,
        x2: float,
        y2: float,
        width: float = 0.75,
        color: tuple[float, float, float] = RULE_GRAY,
    ) -> None:
        r, g, b = color
        self.cmds.append(f"{width:.2f} w {r:.3f} {g:.3f} {b:.3f} RG {x1:.2f} {y1:.2f} m {x2:.2f} {y2:.2f} l S")

    def section_heading(self, title: str) -> None:
        self.y -= 10.0
        self.draw_text(title.upper(), MARGIN_X, self.y, 10.0, font="F2", color=BERRY_WINE)
        self.y -= 3.5
        self.draw_line(MARGIN_X, self.y, PAGE_W - MARGIN_X, self.y, width=0.65, color=RULE_GRAY)
        self.y -= 11.5

    def paragraph(self, text: str, size: float = 9.0, line_h: float = 12.2, color: tuple[float, float, float] = CHARCOAL) -> None:
        for line in wrap_text(text, CONTENT_W, size):
            self.draw_text(line, MARGIN_X, self.y, size, font="F1", color=color)
            self.y -= line_h

    def labeled_line(self, label: str, body: str, size: float = 8.9, line_h: float = 11.8) -> None:
        full = f"{label}: {body}"
        lines = wrap_text(full, CONTENT_W, size)
        for idx, line in enumerate(lines):
            if idx == 0 and line.startswith(f"{label}:"):
                prefix = f"{label}:"
                rest = line[len(prefix):]
                self.draw_text(prefix, MARGIN_X, self.y, size, font="F2", color=CHARCOAL)
                px = MARGIN_X + approx_width(prefix, size, bold=True) + 2.0
                self.draw_text(rest, px, self.y, size, font="F1", color=CHARCOAL)
            else:
                self.draw_text(line, MARGIN_X, self.y, size, font="F1", color=CHARCOAL)
            self.y -= line_h

    def entry_header(self, left: str, right: str = "", size: float = 9.2) -> None:
        self.draw_text(left, MARGIN_X, self.y, size, font="F2", color=DARK_COCOA)
        if right:
            rw = approx_width(right, 8.6, bold=False)
            self.draw_text(right, PAGE_W - MARGIN_X - rw, self.y, 8.6, font="F1", color=MUTED)
        self.y -= 12.0

    def bullet(self, text: str, size: float = 8.9, line_h: float = 11.6) -> None:
        indent = MARGIN_X + 10.0
        lines = wrap_text(text, CONTENT_W - 12.0, size)
        for idx, line in enumerate(lines):
            if idx == 0:
                self.draw_text("-", MARGIN_X + 2.0, self.y, size, font="F2", color=BERRY_WINE)
            self.draw_text(line, indent, self.y, size, font="F1", color=CHARCOAL)
            self.y -= line_h

    def build(self) -> bytes:
        stream = "\n".join(self.cmds).encode("latin-1", errors="replace")
        objs: list[bytes] = []

        def add_obj(body: bytes) -> int:
            objs.append(body)
            return len(objs)

        f1_id = add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
        f2_id = add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")
        content_id = add_obj(
            f"<< /Length {len(stream)} >>\nstream\n".encode("ascii") + stream + b"\nendstream"
        )
        page_id = add_obj(
            f"<< /Type /Page /Parent 5 0 R /MediaBox [0 0 {PAGE_W:.0f} {PAGE_H:.0f}] "
            f"/Resources << /Font << /F1 {f1_id} 0 R /F2 {f2_id} 0 R >> >> "
            f"/Contents {content_id} 0 R >>".encode("ascii")
        )
        pages_id = add_obj(f"<< /Type /Pages /Kids [{page_id} 0 R] /Count 1 >>".encode("ascii"))
        catalog_id = add_obj(f"<< /Type /Catalog /Pages {pages_id} 0 R >>".encode("ascii"))

        out = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
        offsets = [0]
        for idx, obj in enumerate(objs, start=1):
            offsets.append(len(out))
            out.extend(f"{idx} 0 obj\n".encode("ascii"))
            out.extend(obj)
            out.extend(b"\nendobj\n")

        xref_pos = len(out)
        out.extend(f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode("ascii"))
        for off in offsets[1:]:
            out.extend(f"{off:010d} 00000 n \n".encode("ascii"))
        out.extend(
            f"trailer\n<< /Size {len(objs) + 1} /Root {catalog_id} 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode(
                "ascii"
            )
        )
        return bytes(out)


def main() -> None:
    pdf = PdfBuilder()

    # Header
    pdf.draw_centered("YARA HAMED JABER", pdf.y, 17.0, font="F2", color=DARK_COCOA)
    pdf.y -= 15.0
    pdf.draw_centered("Front-End Developer | React.js | Next.js | TypeScript", pdf.y, 10.2, font="F2", color=BERRY_WINE)
    pdf.y -= 13.0
    pdf.draw_centered(
        "yara.5jaber@gmail.com | linkedin.com/in/yara-jaber-07430b377 | github.com/yara5jaber-debug",
        pdf.y,
        8.6,
        font="F1",
        color=MUTED,
    )
    pdf.y -= 11.0
    pdf.draw_centered("Portfolio: yara-jaber-portfolio.vercel.app", pdf.y, 8.6, font="F1", color=MUTED)
    pdf.y -= 7.0
    pdf.draw_line(MARGIN_X, pdf.y, PAGE_W - MARGIN_X, pdf.y, width=1.1, color=DARK_COCOA)
    pdf.y -= 4.0

    # Summary
    pdf.section_heading("Professional Summary")
    pdf.paragraph(
        "Front-end today. Full-stack tomorrow. Front-End Developer studying Computer Systems Engineering, "
        "building responsive web applications with React.js, Next.js, TypeScript, Tailwind CSS, and Supabase. "
        "Focused on REST API integration, form validation, role-based access control, and database-level "
        "security with PostgreSQL Row Level Security."
    )

    # Skills
    pdf.section_heading("Technical Skills")
    pdf.labeled_line(
        "Frontend",
        "JavaScript (ES6+), TypeScript, React.js, Next.js (App Router), HTML5, CSS3, Tailwind CSS, "
        "Bootstrap, Flexbox, CSS Grid, Responsive Web Design, Light/Dark Mode, Arabic RTL Interfaces, "
        "React Hooks, TanStack Query, React Hook Form, Zod, Server Actions",
    )
    pdf.labeled_line(
        "Backend & Databases",
        "Supabase (Auth, PostgreSQL, Row Level Security), REST API Integration, Axios, Front-end CRUD, "
        "JSON Server (mock API), Google Gemini API",
    )
    pdf.labeled_line(
        "Practices & Tools",
        "Form Validation, Loading/Empty/Error States, Authentication Flows, Role-Based Access Control, "
        "Git, GitHub, Vercel, Netlify, Visual Studio Code",
    )

    # Practical Training Experience
    pdf.section_heading("Practical Training Experience")
    pdf.entry_header(
        "Software Development Trainee | Approved Technologies W.L.L. (Practical Training)",
        "July 2026 - September 2026",
    )
    pdf.bullet("Performed requirements analysis and frontend interface development.")
    pdf.bullet("Contributed to database design, software development, and module integration.")
    pdf.bullet("Collaborated within an engineering team with delivery responsibility.")

    # Selected Projects
    pdf.section_heading("Selected Projects")
    pdf.entry_header(
        "TALAQ - Arabic Support Ticket Management Platform",
        "Next.js, React, TypeScript, Tailwind CSS, Supabase",
    )
    pdf.bullet("Built separate interfaces and permissions for customers, support agents, and managers in one workspace.")
    pdf.bullet("Secured data at the database level using Supabase Auth, PostgreSQL, and Row Level Security policies.")
    pdf.bullet("Implemented overdue ticket monitoring, work assignment, and AI-assisted conversation summaries via Google Gemini in an Arabic RTL UI.")
    pdf.draw_text("Live: talaq.vercel.app | Code: github.com/yara5jaber-debug/talaq", MARGIN_X + 10.0, pdf.y, 8.4, font="F1", color=MUTED)
    pdf.y -= 13.0

    pdf.entry_header(
        "EduTrack - Learning Management Platform",
        "Next.js, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, Zod",
    )
    pdf.bullet("Built course discovery, filtering, enrollment, lessons, assignments, calendar, profile, and progress tracking in light and dark modes.")
    pdf.bullet("Integrated REST CRUD endpoints with JSON Server, form validation via React Hook Form and Zod, and a demo authentication flow.")
    pdf.draw_text("Live: edutrack-wine.vercel.app | Code: github.com/yara5jaber-debug/edutrack", MARGIN_X + 10.0, pdf.y, 8.4, font="F1", color=MUTED)
    pdf.y -= 13.0

    pdf.labeled_line(
        "Additional Projects",
        "User Management System (Next.js, TypeScript, Tailwind CSS, Supabase - user-management-system-mu-six.vercel.app) | "
        "Prayer Times (JavaScript, Axios, Aladhan REST API - prayer3times.netlify.app) | "
        "Photography Booking (JavaScript - yara-photography-booking.netlify.app)",
    )

    # Education
    pdf.section_heading("Education")
    pdf.entry_header("Al-Azhar University | Bachelor's Degree in Computer Systems Engineering")

    # Certificate
    pdf.section_heading("Certificate")
    pdf.entry_header("FrontEnd Web Development | Code Tech (120 Training Hours)", "July 24, 2025 - September 25, 2025")

    # Languages
    pdf.section_heading("Languages")
    pdf.paragraph("Arabic | English")

    assert pdf.y >= 32.0, f"CV overflowed 1 page: bottom y={pdf.y:.1f}"
    OUT_PDF.write_bytes(pdf.build())
    print(f"Wrote {OUT_PDF} ({OUT_PDF.stat().st_size} bytes, bottom y={pdf.y:.1f})")


if __name__ == "__main__":
    main()
