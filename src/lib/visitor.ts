/** The visitor's system when ymd exists for it. Phones and tablets have none. */
export function visitorSystem(nav: Navigator = navigator): "windows" | "linux" | "macos" | null {
  const agent = nav.userAgent;
  if (/Android|iPhone|iPad|iPod|CrOS|Mobile/i.test(agent)) return null;
  // an iPad says it is a Mac, but no Mac has a touch screen
  if (/Macintosh/.test(agent)) return nav.maxTouchPoints > 1 ? null : "macos";
  if (/Windows/.test(agent)) return "windows";
  return /Linux|X11/.test(agent) ? "linux" : null;
}
