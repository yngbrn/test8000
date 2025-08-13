
import React from 'react'

export default function Footer() {
  return (
    <footer className="footer" dangerouslySetInnerHTML={ __html: `
    <div class="container" style="padding:24px 0;opacity:.8;font-size:14px">
      © <span id="year"></span> All rights reserved.
      <script>document.getElementById('year').textContent=new Date().getFullYear()</script>
    </div>
    ` } />
  )
}
