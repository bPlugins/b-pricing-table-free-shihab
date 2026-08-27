import { getBoxCSS, isValidCSS } from "../../../bpl-tools/utils/getCSS";

  // switchable
  export const getBorderCSS = (border) => {
    if (!border) return '';

    const { width, style, color, side = 'all', radius } = border;

    const borderValue = `${width || '0px'} ${style || 'solid'} ${color || 'transparent'}`;
    const borderRadius = getBoxCSS(radius);
    const cssLines = [];

    const sideGroups = {
      topRightBottom: ['top', 'right', 'bottom'],
      topRightLeft: ['top', 'right', 'left'],
      topBottomLeft: ['top', 'bottom', 'left'],
      rightBottom: ['right', 'bottom'],
      rightLeft: ['right', 'left'],
      rightBottomLeft: ['right', 'bottom', 'left'],
      bottomLeft: ['bottom', 'left'],
    };

    const sideToCSS = {
      top: 'border-top',
      right: 'border-right',
      bottom: 'border-bottom',
      left: 'border-left',
    };

    if (side === 'all') {
      cssLines.push(`border: ${borderValue};`);
    } else if (sideGroups[side]) {
      sideGroups[side].forEach((s) => {
        cssLines.push(`${sideToCSS[s]}: ${borderValue};`);
      });
    } else {
      Object.entries(sideToCSS).forEach(([key, cssProp]) => {
        if (side.includes(key)) {
          cssLines.push(`${cssProp}: ${borderValue};`);
        }
      });
    }

    cssLines.push(isValidCSS('border-radius', borderRadius));

    return cssLines.join('\n');
  };

  // discountTextColor function

  export const generateGradientCSS = (gradient) => {
    if (!gradient?.colors || gradient.colors.length < 2) return 'transparent';

    const colorStops = gradient.colors
      .map((c) => `${c.color} ${c.position}%`)
      .join(', ');

    if (gradient.type === 'radial') {
      return `radial-gradient(${gradient.radialType} at ${gradient.centerPositions?.x || 50}% ${gradient.centerPositions?.y || 50}%, ${colorStops})`;
    }

    return `linear-gradient(${gradient.angel || 90}deg, ${colorStops})`;
  };
  // generateGradientTextCSS function
  export const generateGradientTextCSS = (gradient) => {
     const firstColor = gradient?.colors?.[0]?.color || 'currentColor';
    return `
      background: ${generateGradientCSS(gradient)};
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
        caret-color: ${firstColor};
    `;
  };



