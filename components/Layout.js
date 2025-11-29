import Nav from "./Nav"
import Footer from "./Footer"

export default function Layout({ children, meta }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  )
}
