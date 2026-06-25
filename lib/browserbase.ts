import Browserbase from "@browserbasehq/sdk";

let bbInstance: Browserbase | null = null;

export function getBrowserbase(): Browserbase {
  if (!bbInstance) {
    const apiKey = process.env.BROWSERBASE_API_KEY;

    if (!apiKey) {
      throw new Error(
        "The BROWSERBASE_API_KEY environment variable is missing or empty; either provide it, or instantiate the Browserbase client with an apiKey option.",
      );
    }

    bbInstance = new Browserbase({ apiKey });
  }

  return bbInstance;
}
