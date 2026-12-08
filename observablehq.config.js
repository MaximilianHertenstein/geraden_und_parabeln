// See https://observablehq.com/framework/config for documentation.
export default {
  // The app’s title; used in the sidebar and webpage titles.
  title: "Geraden und Parabeln",

  pages: [
    {
      name: "Lernen",
      pages: [
        {name: "Start", path: "/index"},
        {name: "Geradengleichungen", path: "/geradengleichungen"},
        {name: "Steigungsdreieck", path: "/steigungsdreieck"},
        {name: "Parabeln zeichnen", path: "/parabeln-zeichnen"},
        {name: "Quadratische Gleichungen lösen", path: "/quadratische-gleichungen"},
        {name: "Schnittpunkt mit der y-Achse", path: "/achsenschnittpunkte"},
        {name: "Schnittpunkt mit der x-Achse", path: "/achsenschnittpunkte-x"},
        {name: "Punktprobe", path: "/punktprobe"},
        {name: "Parallele Geraden", path: "/parallele-geraden"},
        {name: "Schnittpunkte von Geraden", path: "/schnittpunkte-geraden"},
        {name: "Steigung als Bruch", path: "/steigung-als-bruch"}
      ]
    },
    {
      name: "Alternative",
      pages: [
        {name: "Lernübersicht", path: "/alternative/ueberblick"},
        {name: "Geraden", path: "/alternative/geraden"},
        {name: "Parabeln", path: "/alternative/parabeln"}
      ]
    }
  ],

  // Content to add to the head of the page, e.g. for a favicon:
  head: '<link rel="icon" href="observable.png" type="image/png" sizes="32x32">',

  // The path to the source root.
  root: "src",

  // Base path for GitHub Pages project sites (e.g. "/<repo>/").
  // Wird im Deploy-Workflow über BASE_PATH gesetzt, lokal "/" .
  base: process.env.BASE_PATH ?? "/",

  // Some additional configuration options and their defaults:
  // theme: "default", // try "light", "dark", "slate", etc.
  // header: "", // what to show in the header (HTML)
  // footer: "Built with Observable.", // what to show in the footer (HTML)
  // sidebar: true, // whether to show the sidebar
  // toc: true, // whether to show the table of contents
  // pager: true, // whether to show previous & next links in the footer
  // output: "dist", // path to the output root for build
  // search: true, // activate search
  // linkify: true, // convert URLs in Markdown to links
  // typographer: false, // smart quotes and other typographic improvements
  // preserveExtension: false, // drop .html from URLs
  // preserveIndex: false, // drop /index from URLs
};
