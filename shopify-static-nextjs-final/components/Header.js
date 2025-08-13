
import React from 'react'

export default function Header() {
  return (
    <header className="header" dangerouslySetInnerHTML={ __html: `
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;padding:12px 0">
      <a href="/"><strong>Site</strong></a>
      <nav class="nav"><a href="/">Home</a><a href="/about" style="margin-left:12px">About</a><a href="/faq" style="margin-left:12px">FAQ</a></nav>
    </div>
    ` } />
  )
}
