// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import About from "@/app/about/page";

describe("About page", () => {
  it("renders the tech stack", () => {
    render(<About />);

    for (const tech of ["Next.js", "React", "Prisma", "Framer Motion"]) {
      expect(screen.getByText(tech)).toBeInTheDocument();
    }
  });

  it("renders the journey timeline entries", () => {
    render(<About />);

    expect(screen.getByText("Started Coding")).toBeInTheDocument();
    expect(screen.getByText("Built My First JavaScript Apps")).toBeInTheDocument();
    expect(screen.getByText("Went Full Stack")).toBeInTheDocument();
    expect(screen.getByText("Apr 2026 – Present")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View CountryStateCity/ })).toHaveAttribute("href", "https://countrystatecity.in");
    expect(screen.getByRole("link", { name: /View MakeMySiteLive/ })).toHaveAttribute("href", "https://makemysitelive.com");
  });

  it("renders the internship work", () => {
    render(<About />);

    expect(screen.getByRole("heading", { name: "Internship Work" })).toBeInTheDocument();
    expect(screen.getByText(/wildcard subdomain/)).toBeInTheDocument();
  });
});
