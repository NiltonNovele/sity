import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "sonner";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Portfolio from "@/pages/Portfolio";
import Insights from "@/pages/Insights";
import Contact from "@/pages/Contact";
import Legal from "@/pages/Legal";

/* Scroll to top on route change, or to the #hash target when present. */
function ScrollManager() {
  const [loc] = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }, [loc]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/insights" component={Insights} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacidade"><Legal title="Política de Privacidade" /></Route>
        <Route path="/cookies"><Legal title="Política de Cookies" /></Route>
        <Route path="/termos"><Legal title="Termos de Utilização" /></Route>
        <Route><Legal title="Página não encontrada" notFound /></Route>
      </Switch>
      <Toaster theme="dark" position="bottom-center" />
    </>
  );
}
