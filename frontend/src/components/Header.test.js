import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import axios from "../api";
import Header from "./Header";

jest.mock("react-router-dom", () => ({ NavLink: () => null }), { virtual: true });
jest.mock("../api", () => ({ get: jest.fn() }));
jest.mock("./SurpriseGame", () => () => null);

test("the second avatar can appear while the first is still loading", async () => {
  axios.get.mockImplementation(url =>
    url.endsWith("/3")
      ? Promise.resolve({ data: { avatarUrl: "/right.jpg" } })
      : new Promise(() => {})
  );
  render(<Header />);
  expect(axios.get).toHaveBeenCalledWith(expect.stringMatching(/users\/1$/));
  expect(axios.get).toHaveBeenCalledWith(expect.stringMatching(/users\/3$/));
  const avatar = screen.getByAltText("user 3");
  await waitFor(() => expect(avatar.getAttribute("src")).toBe("/right.jpg"));
});
