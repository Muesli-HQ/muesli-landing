import React from 'react';
import { microsoftStoreId } from './platform.js';

export function StoreBadge({ interactive = false }) {
  const badge = (
    <a className="store-badge" href={`https://get.microsoft.com/installer/download/${microsoftStoreId}?referrer=appbadge`} target="_self">
      <img src="/images/microsoft-store-dark.svg" width="200" height="55" alt="Get muesli for Windows from the Microsoft Store" />
    </a>
  );
  if (!interactive) return badge;

  // Microsoft's shadow DOM replaces the static link when the widget loads.
  return <>
    <script type="module" async src="https://get.microsoft.com/badge/ms-store-badge.bundled.js" />
    <ms-store-badge
      productid={microsoftStoreId}
      productname="Muesli: Voice & Meeting Notes"
      window-mode="direct"
      theme="auto"
      size="large"
      language="en-us"
      animation="on"
    >{badge}</ms-store-badge>
  </>;
}
