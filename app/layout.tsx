export default function RootLayout({ children }) {
  return (
    <html>
      <body style={{ fontFamily: "system-ui", background: "#fafafa" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
          {children}
        </div>
      </body>
    </html>
  )
}
