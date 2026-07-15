import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductArtwork } from "./ProductArtwork";

describe("ProductArtwork", () => {
  it("renders the fallback without creating an image request when no source is available", () => {
    render(<ProductArtwork alt="都市异兽档案系列潮玩阵容" fallback="都市异兽档案" />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("都市异兽档案")).toBeInTheDocument();
  });

  it("renders descriptive local product artwork with a stable fallback", () => {
    render(
      <ProductArtwork
        alt="霓虹补给街区密封盲盒包装"
        fallback="霓虹补给"
        src="/missing.webp"
      />,
    );

    const image = screen.getByRole("img", { name: "霓虹补给街区密封盲盒包装" });
    fireEvent.error(image);

    expect(screen.getByText("霓虹补给")).toBeInTheDocument();
  });
});
