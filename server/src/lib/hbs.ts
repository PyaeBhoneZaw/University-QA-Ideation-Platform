import * as exphbs from 'express-handlebars';
import path from 'path';
import fs from 'fs/promises';

export const hbs = exphbs.create();

export const generateTemplateString = async (template: string, data: any) => {
  const templatePath = path.join(__dirname, '../../templates', template);
  const templateContent = await fs.readFile(templatePath, 'utf8');

  const t = hbs.handlebars.compile(templateContent, { strict: true });
  return t(data);
};
