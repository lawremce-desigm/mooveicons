figma.showUI(__html__, { width: 400, height: 600 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === "insert-icon") {
    const svg = msg.svg;
    const nodes = figma.createNodeFromSvg(svg);
    nodes.x = figma.viewport.center.x;
    nodes.y = figma.viewport.center.y;
    figma.currentPage.appendChild(nodes);
    figma.viewport.scrollAndZoomIntoView([nodes]);
  }
};
