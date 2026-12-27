export const toPascalCase = (name: string) =>
  name.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());

export const toCamelCase = (name: string) =>
  toPascalCase(name).replace(/^\w/, (letter) => letter.toLowerCase());
