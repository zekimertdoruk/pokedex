import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test("stores values under separate keys and replaces an existing value", async () => {
  const cache = new Cache(1000);
  cache.add("first", { name: "original" });
  cache.add("second", 0);
  cache.add("first", { name: "updated" });

  expect(cache.get<{ name: string }>("first")).toEqual({ name: "updated" });
  expect(cache.get<number>("second")).toBe(0);
  expect(cache.get("missing")).toBeUndefined();
  try{
    await expect.poll(() => cache.get("first"),{interval:1000,timeout:5000}).toBeUndefined();
    cache.add("later", 10);
    expect(cache.get<number>("later")).toBe(10);
  }
  finally{
    cache.stopReapLoop();
    setTimeout(() =>{
      expect(cache.get<number>("later")).toBe(10);
    }
    ,2000);
  }
});
