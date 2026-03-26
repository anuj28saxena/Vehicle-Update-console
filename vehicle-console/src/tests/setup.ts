
import "@testing-library/jest-dom";

import { beforeAll, afterAll } from "vitest";
import { setupServer } from "msw/node";
import { handlers } from "../mocks/handlers";

const server = setupServer(...handlers);

beforeAll(() => server.listen());
afterAll(() => server.close());