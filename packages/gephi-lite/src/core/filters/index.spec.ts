import { ScriptFilterType } from "@gephi/gephi-lite-sdk";
import { describe, expect, it } from "vitest";

import { addFilter, deleteCurrentFilter, updateFilter } from "./index";
import { getEmptyFiltersState } from "./utils";

describe("Filters producers", () => {
  describe("#deleteCurrentFilter", () => {
    it("should throw when there is no filter to delete", () => {
      expect(() => {
        deleteCurrentFilter()(getEmptyFiltersState());
      }).toThrow();
    });
  });

  describe("#addFilter and #updateFilter with named script filters", () => {
    it("should store, rename, and clear custom script filter names", () => {
      const initial: ScriptFilterType = { type: "script", itemType: "nodes", name: "Hubs" };
      const addedState = addFilter(initial)(getEmptyFiltersState());
      expect((addedState.filters[0] as ScriptFilterType).name).toBe("Hubs");

      const renamedState = updateFilter(0, { ...initial, name: "Top Hubs" })(addedState);
      expect((renamedState.filters[0] as ScriptFilterType).name).toBe("Top Hubs");

      const clearedState = updateFilter(0, { ...initial, name: undefined })(renamedState);
      expect((clearedState.filters[0] as ScriptFilterType).name).toBeUndefined();
    });
  });
});
