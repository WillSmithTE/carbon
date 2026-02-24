import React from "react";
import { render, screen } from "@testing-library/react";
import OptionGroupHeader from ".";

test("should render the `label` and `icon` when no children are provided", () => {
  render(<OptionGroupHeader label="foo" icon="shop" />);

  expect(screen.getByText("foo")).toBeVisible();
  expect(screen.getByText("foo").tagName).toBe("SPAN");
  expect(screen.getByTestId("icon")).toBeVisible();
});

test("should not render the `label` and `icon` when `children` are passed", () => {
  render(
    <OptionGroupHeader label="foo" icon="shop">
      <span>bar</span>
    </OptionGroupHeader>,
  );

  expect(screen.getByText("bar")).toBeVisible();
  expect(screen.queryByText("foo")).not.toBeInTheDocument();
  expect(screen.queryByTestId("icon")).not.toBeInTheDocument();
});

test("should render with the expected `data-` attributes", () => {
  render(
    <OptionGroupHeader
      label="foo"
      icon="shop"
      data-element="bar"
      data-role="baz"
    />,
  );

  const optionGroupHeader = screen.getByTestId("baz");

  expect(optionGroupHeader).toHaveAttribute(
    "data-component",
    "option-group-header",
  );
  expect(optionGroupHeader).toHaveAttribute("data-element", "bar");
});

test("should trigger a console warning when no label or children are provided", () => {
  const spy = jest.spyOn(console, "warn").mockImplementation(() => {});
  render(<OptionGroupHeader />);

  expect(spy).toHaveBeenCalledWith(
    "OptionGroupHeader requires either a label or children to be provided",
  );
  spy.mockRestore();
});

test("should render as an li element", () => {
  render(<OptionGroupHeader label="foo" data-role="header" />);

  expect(screen.getByTestId("header").tagName).toBe("LI");
});
