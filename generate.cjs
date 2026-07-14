const fs = require('fs');

const files = [
  { name: 'BuiltToScaleIcon', path: 'C:/Users/User/Downloads/Built to Scale (1).svg' },
  { name: 'WorkflowAutomationIcon', path: 'C:/Users/User/Downloads/Workflow Automation (1).svg' },
  { name: 'AutonomousAgentsIcon', path: 'C:/Users/User/Downloads/Autonomous agents  (1).svg' },
  { name: 'BusinessProductivityIcon', path: 'C:/Users/User/Downloads/business productivity (1).svg' },
  { name: 'SystemIntegrationIcon', path: 'C:/Users/User/Downloads/System integration (1).svg' },
];

let output = `import React from 'react';\n\n`;

for (const file of files) {
  let content = fs.readFileSync(file.path, 'utf8');
  // extract inner content of <svg>
  let inner = content.substring(content.indexOf('<defs>'), content.indexOf('</svg>'));
  
  // convert attributes to React camelCase
  inner = inner.replace(/clip-path/g, 'clipPath');
  inner = inner.replace(/clip-rule/g, 'clipRule');
  inner = inner.replace(/fill-rule/g, 'fillRule');
  inner = inner.replace(/fill-opacity/g, 'fillOpacity');
  inner = inner.replace(/xmlns:xlink/g, 'xmlnsXlink');
  
  // change static color to currentColor so it inherits styles correctly
  inner = inner.replace(/fill="#092121"/g, 'fill="currentColor"');
  
  // make ids unique to avoid conflicts when multiple svgs are on page
  inner = inner.replace(/id="([a-f0-9]+)"/g, `id="$1_${file.name}"`);
  inner = inner.replace(/url\(#([a-f0-9]+)\)/g, `url(#$1_${file.name})`);

  output += `export function ${file.name}({ size = 18, className, style, ...props }: any) {\n`;
  output += `  return (\n`;
  output += `    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 39 39" className={className} style={style} {...props}>\n`;
  output += `      ${inner}\n`;
  output += `    </svg>\n`;
  output += `  );\n`;
  output += `}\n\n`;
}

fs.writeFileSync('src/components/nuvoryn/AboutIcons.tsx', output);
console.log("Successfully generated AboutIcons.tsx");
