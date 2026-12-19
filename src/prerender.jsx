import React from 'react';
import { renderToString } from 'react-dom/server';

const pages = import.meta.glob('./views/**/*.jsx', { eager: true, import: 'default' });

export function renderPage(name) {
  const Page = pages[`./views/${name}.jsx`];
  return renderToString(<Page />);
}
