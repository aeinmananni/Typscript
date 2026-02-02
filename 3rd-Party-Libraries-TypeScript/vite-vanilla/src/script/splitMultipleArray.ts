import _ from "lodash";

export default function SplitMultipleArray<T>(array: T[]): T[][] {
  return _.chunk<T>(array, 2);
}
