import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/about" }));
vi.mock("@/app/actions/auth", () => ({ signOut: vi.fn() }));

import { SidebarProvider } from "@/components/ui/sidebar";
import { SidebarAccount } from "./sidebar-account";

const principal = { discord_id: "1", username: "ana", global_name: "Ana", avatar: null } as const;

describe("SidebarAccount", () => {
  it("lists About above Settings in the foot, current on /about, with no pin control", () => {
    const html = renderToStaticMarkup(
      <SidebarProvider>
        <SidebarAccount principal={principal as never} />
      </SidebarProvider>,
    );
    const about = html.indexOf('href="/about"');
    expect(about).toBeGreaterThan(-1);
    expect(about).toBeLessThan(html.indexOf('href="/settings"'));
    expect(html).toMatch(/data-active=""[^>]*href="\/about"/);
    expect(html).not.toMatch(/Pin About|Pin to sidebar/);
  });
});
