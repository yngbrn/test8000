
import Header from './Header'
import Footer from './Footer'
import Script from 'next/script'

export default function Layout({ children }) {
  return (
    <div className="site">
      {/* jQuery for themes that expect it */}
      <Script src="https://code.jquery.com/jquery-3.6.0.min.js" strategy="beforeInteractive" />
      {/* Auto-load all theme scripts from /public/scripts after hydration */}
      
      <Script src="/scripts/deferrable-data.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/global.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-account-login.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-call-to-action-sticker.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-curved-text.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-focused-quick-buy.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-gift-card-recipient.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-photoswipe.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-product-model.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-product.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-quick-buy.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-vimeo-embed.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/island-youtube-embed.bundle.js" strategy="afterInteractive" />
      <Script src="/scripts/shapes-animations.js" strategy="afterInteractive" />
      <Script src="/scripts/theme-editor-support.js" strategy="afterInteractive" />
      <Script src="/scripts/theme-events.js" strategy="afterInteractive" />
      <Script src="/scripts/utils.js" strategy="afterInteractive" />
      <Script src="/scripts/vendor.bundle.min.js" strategy="afterInteractive" />
      <Header />
      <main className="main">{children}</main>
      <Footer />
    </div>
  )
}
