import React from 'react';
import { hydrateRoot } from 'react-dom/client';

const pages = import.meta.glob('./views/**/*.jsx');
const root = document.getElementById('root');
const { default: Page } = await pages[`./views/${root.dataset.page}.jsx`]();

hydrateRoot(root, <Page />);
