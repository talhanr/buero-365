import { StyleSheet } from "@react-pdf/renderer";

export const {
  container,
  greyText,
  leftColumn,
  rightColumn,
  textBase,
  textSmall,
} = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    marginTop: 5,
    padding: 20,
  },
  leftColumn: {
    display: "flex",
    flexDirection: "column",
    rowGap: 0,
    width: "65%",
  },
  rightColumn: {
    flexDirection: "column",
    rowGap: 0,
    width: "35%",
  },
  textBase: {
    color: "#000",
    fontSize: 8,
    fontWeight: 500,
    // fontStyle: "medium",
  },
  textSmall: {
    color: "#000",
    fontSize: 12,
  },
  greyText: {
    color: "#404040",
  },
});
